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
  addons.setConfig({ theme: pucheroTheme(name) })
}

// Start with the theme in the address, so a dark page doesn't open in light.
apply(/theme:dark/.test(decodeURIComponent(location.search)) ? "dark" : "light")

// Then follow the light/dark switch in the toolbar.
addons.register("puchero/theme", (api) => {
  const follow = ({ globals }: { globals: { theme?: string } }) =>
    apply(globals.theme === "dark" ? "dark" : "light")
  api.on(SET_GLOBALS, follow)
  api.on(GLOBALS_UPDATED, follow)
})
