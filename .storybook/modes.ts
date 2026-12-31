import { definePreviewAddon } from "storybook/internal/csf"

import { backdrop, contrast, paint } from "./focus"

/*
 * Checks two settings people turn on in their computer, in every story. They
 * only run in the "storybook-modes" test project, which turns both on:
 *
 * - High contrast mode: whatever is on, selected or current has to look like
 *   it, with a fill, a line or an icon at 3:1. The browser drops most colors
 *   there, and axe doesn't check states.
 * - Less motion: nothing may move or fade, except a spinner.
 */
const ON = [
  "[aria-pressed=true]",
  "[aria-checked=true]",
  "[aria-selected=true]",
  "[aria-current]:not([aria-current=false])",
  "[data-slot=table-row][data-state=selected]",
].join(", ")

const visible = (element: Element) =>
  element.checkVisibility({ opacityProperty: true, visibilityProperty: true })

/** Whether an element, or something in it, has a mark that shows. */
function showsState(element: Element) {
  // A tick is only there when a box or an option is on. An icon in a button is
  // there in both states, so it says nothing.
  const tick = element.matches("[aria-checked], [role=option]")
  if (getComputedStyle(element).textDecorationLine === "underline") return true

  return [element, ...element.querySelectorAll("*")].some((part) => {
    if (!visible(part)) return false
    if (part instanceof SVGElement) return tick
    const behind = backdrop(part.parentElement)
    return ["", "::before", "::after"].some((pseudo) => {
      const style = getComputedStyle(part, pseudo || null)
      if (pseudo && (style.content === "none" || style.opacity === "0"))
        return false
      return contrast(paint(style.backgroundColor, behind), behind) >= 3
    })
  })
}

/** The row around a button shows the state, or it's text, not a control. */
const shownElsewhere = (element: Element) =>
  element.matches("[aria-disabled=true]") ||
  element.parentElement?.closest("[data-state=selected]")

function moves(element: Element) {
  return ["", "::before", "::after"].some((pseudo) => {
    const style = getComputedStyle(element, pseudo || null)
    const times = [
      style.animationName === "none" ? "0s" : style.animationDuration,
      style.transitionDuration,
    ]
    return times
      .join()
      .split(",")
      .some((time) => parseFloat(time) > 0.01)
  })
}

const describe = (element: Element) =>
  `${element.getAttribute("data-slot") ?? element.tagName.toLowerCase()} "${(
    element.getAttribute("aria-label") ??
    element.textContent ??
    ""
  )
    .trim()
    .slice(0, 30)}"`

function checkModes() {
  const problems: string[] = []
  if (matchMedia("(forced-colors: active)").matches)
    for (const element of document.body.querySelectorAll(ON))
      if (visible(element) && !shownElsewhere(element) && !showsState(element))
        problems.push(`${describe(element)} doesn't show that it's on`)
  if (matchMedia("(prefers-reduced-motion: reduce)").matches)
    // Storybook's own loading screen, hidden in the page, doesn't count.
    for (const element of document.body.querySelectorAll(
      "*:not(.sb-wrapper, .sb-wrapper *)"
    ))
      if (!element.matches(".animate-spin") && moves(element))
        problems.push(`${describe(element)} still moves`)
  if (problems.length)
    throw new Error(
      `High contrast mode or less motion:\n- ${problems.join("\n- ")}`
    )
}

export default () =>
  definePreviewAddon({
    afterEach: () => {
      if ("__vitest_browser__" in globalThis) checkModes()
    },
  })
