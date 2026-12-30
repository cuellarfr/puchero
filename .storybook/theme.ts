import { create } from "storybook/theming/create"

export type ThemeName = "light" | "dark"

/*
 * puchero's look for Storybook's own parts: the sidebar, the toolbars and the
 * docs pages. Storybook mixes some of these colors itself, so it needs real
 * values, not var(--name). They're read from theme.css, which the page has
 * already loaded, so nothing is typed here twice.
 */
export function pucheroTheme(name: ThemeName) {
  // Switch the page to that theme just long enough to read its values.
  const root = document.documentElement
  const before = root.getAttribute("data-theme")
  root.setAttribute("data-theme", name)
  const style = getComputedStyle(root)
  const get = (variable: string) => style.getPropertyValue(variable).trim()

  const theme = create({
    base: name,
    brandTitle: "puchero",
    fontBase: get("--font-sans"),
    fontCode: get("--font-mono"),

    // Ink for what can be pressed. Orange is only for what's current, and
    // manager.css adds it there.
    colorPrimary: get("--foreground"),
    colorSecondary: get("--foreground"),

    appBg: get("--sidebar"),
    appContentBg: get("--background"),
    appPreviewBg: get("--background"),
    appHoverBg: get("--accent"),
    appBorderColor: get("--border"),
    appBorderRadius: parseFloat(get("--radius")),

    textColor: get("--foreground"),
    textInverseColor: get("--background"),
    textMutedColor: get("--muted-foreground"),

    barBg: get("--background"),
    barTextColor: get("--muted-foreground"),
    barHoverColor: get("--foreground"),
    barSelectedColor: get("--foreground"),

    buttonBg: get("--background"),
    buttonBorder: get("--input"),
    booleanBg: get("--muted"),
    booleanSelectedBg: get("--background"),
    inputBg: get("--background"),
    inputBorder: get("--input"),
    inputTextColor: get("--foreground"),
    inputBorderRadius: parseFloat(get("--radius")),
  })

  if (before === null) root.removeAttribute("data-theme")
  else root.setAttribute("data-theme", before)
  return theme
}
