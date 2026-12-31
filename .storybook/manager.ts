// Storybook's own interface, around the stories: its colors and type.
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events"
import { addons } from "storybook/manager-api"

import "./manager.css"
import { pucheroTheme, type ThemeName } from "./theme"

let current: ThemeName | undefined

function apply(name: ThemeName) {
  if (name === current) return
  current = name
  // For manager.css, which uses the variables themselves.
  document.documentElement.setAttribute("data-theme", name)
  const theme = pucheroTheme(name)
  addons.setConfig({ theme })
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme.appBg)
}

// Storybook puts its own name in every title, with no setting for it:
// "Components / Button - Primary ⋅ Storybook". This makes it "Button: Primary
// · puchero", and "puchero" when no page is open yet. A desktop shortcut takes
// its name from here.
function fixTitle() {
  const page = document.title.match(/^(?:.* \/ )?(.+) - (.+) ⋅ Storybook$/)
  if (page) {
    const [, name, story] = page
    const isDocs = story === "Docs" || story === name
    document.title = `${isDocs ? name : `${name}: ${story}`} · puchero`
  } else if (document.title.endsWith("Storybook")) {
    document.title = "puchero"
  }
}
fixTitle()
new MutationObserver(fixTitle).observe(document.head, {
  subtree: true,
  childList: true,
  characterData: true,
})

// Start with the theme in the address, so a dark page doesn't open in light.
apply(/theme:dark/.test(decodeURIComponent(location.search)) ? "dark" : "light")

// Then follow the light/dark switch in the toolbar.
addons.register("puchero/theme", (api) => {
  const follow = ({ globals }: { globals: { theme?: string } }) =>
    apply(globals.theme === "dark" ? "dark" : "light")
  api.on(SET_GLOBALS, follow)
  api.on(GLOBALS_UPDATED, follow)
})
