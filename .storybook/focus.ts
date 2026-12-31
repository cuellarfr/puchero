import { definePreviewAddon } from "storybook/internal/csf"

/*
 * Checks that keyboard focus shows, in every story and both themes. axe
 * doesn't look at this. It moves the focus to each control in turn and
 * compares the styles before and after: something has to appear (an outline, a
 * ring, a border, or the line in a menu) with 3:1 contrast against what's
 * behind it.
 *
 * It only runs in `npm test`, so it doesn't move your focus in Storybook.
 */
const MIN_CONTRAST = 3

const CONTROLS =
  "a[href], button, input, select, textarea, [tabindex], [contenteditable=true]"
/** The arrow keys reach these, not Tab. */
const ITEMS = "[role^=menuitem], [role=option]"

type Rgb = [number, number, number]
type Mark = { key: string; color: string; behind: Rgb }

const canvas = document.createElement("canvas")
canvas.width = canvas.height = 1
const pen = canvas.getContext("2d", { willReadFrequently: true })!

/** What a CSS color looks like on top of another one. */
export function paint(color: string, [r, g, b]: Rgb): Rgb {
  for (const fill of [`rgb(${r} ${g} ${b})`, color]) {
    pen.fillStyle = fill
    pen.fillRect(0, 0, 1, 1)
  }
  const [red, green, blue] = pen.getImageData(0, 0, 1, 1).data
  return [red, green, blue]
}

/** The color behind an element, from the page up to it. */
export function backdrop(element: Element | null): Rgb {
  if (!element) return [255, 255, 255]
  return paint(
    getComputedStyle(element).backgroundColor,
    backdrop(element.parentElement)
  )
}

function luminance(color: Rgb) {
  const [r, g, b] = color.map((channel) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a: Rgb, b: Rgb) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/** The lines drawn around a control or the boxes it sits in. */
function marks(control: Element): Mark[] {
  const found: Mark[] = []
  let element: Element | null = control
  // Three levels up: a field in a group shows its focus on the group.
  for (let level = 0; element && level < 4; level++) {
    const style = getComputedStyle(element)
    const behind = backdrop(element.parentElement)
    const add = (kind: string, color: string, on = behind) =>
      found.push({ key: `${level} ${kind} ${color}`, color, behind: on })

    if (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 1)
      add("outline", style.outlineColor)
    // Every side, because buttons in a group share an edge.
    for (const side of ["top", "right", "bottom", "left"]) {
      const get = (part: string) =>
        style.getPropertyValue(`border-${side}-${part}`)
      if (get("style") !== "none" && parseFloat(get("width")) >= 1)
        add("border", get("color"))
    }
    // Computed shadows are "color x y blur spread", with commas between them.
    for (const shadow of style.boxShadow.split(/,(?![^(]*\))/)) {
      const [, color, spread] =
        shadow.match(/^\s*(.+?\)) \S+ \S+ \S+ (\S+)px/) ?? []
      if (color && parseFloat(spread) >= 1) add("ring", color)
    }
    if (level === 0) {
      const line = getComputedStyle(element, "::before")
      if (line.content !== "none" && parseFloat(line.width) >= 1)
        add("line", line.backgroundColor, backdrop(element))
    }
    element = element.parentElement
  }
  return found
}

function describe(element: Element) {
  const name = element.getAttribute("aria-label") ?? element.textContent ?? ""
  const kind =
    element.getAttribute("data-slot") ?? element.tagName.toLowerCase()
  return `${kind} "${name.trim().slice(0, 30)}"`
}

function reachable(element: HTMLElement) {
  return (
    (element.tabIndex >= 0 || element.matches(ITEMS)) &&
    !element.matches(":disabled, [data-disabled], [aria-disabled=true]") &&
    !element.closest("[aria-hidden=true], [inert]") &&
    element.checkVisibility({ visibilityProperty: true })
  )
}

function checkFocus() {
  // Without this, a border read too early is still halfway to its new color.
  const still = document.createElement("style")
  still.textContent =
    "*, ::before, ::after { transition: none !important; animation: none !important }"
  document.head.append(still)

  const problems: string[] = []
  try {
    const controls = [
      ...document.body.querySelectorAll<HTMLElement>(`${CONTROLS}, ${ITEMS}`),
    ].filter(reachable)

    for (const control of controls) {
      // Moving the focus can close a menu, and take its items with it.
      if (!control.isConnected) continue
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      control.removeAttribute("data-highlighted")
      const before = new Set(marks(control).map((mark) => mark.key))

      control.focus({ preventScroll: true })
      // In a combobox the focus stays in the field, and this marks the item.
      if (control.matches(ITEMS)) control.setAttribute("data-highlighted", "")
      else if (document.activeElement !== control) continue

      const best = Math.max(
        0,
        ...marks(control)
          .filter((mark) => !before.has(mark.key))
          .map((mark) => contrast(paint(mark.color, mark.behind), mark.behind))
      )
      if (best < MIN_CONTRAST)
        problems.push(
          `${describe(control)}: ${best ? `${best.toFixed(1)}:1` : "nothing changes"}`
        )
    }
  } finally {
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur()
    still.remove()
  }

  if (problems.length)
    throw new Error(
      `Keyboard focus doesn't show enough (it needs ${MIN_CONTRAST}:1):\n- ${problems.join("\n- ")}`
    )
}

export default () =>
  definePreviewAddon({
    afterEach: () => {
      if ("__vitest_browser__" in globalThis) checkFocus()
    },
  })
