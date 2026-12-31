import * as React from "react"
import { definePreview, type ReactRenderer } from "@storybook/react-vite"
import addonA11y from "@storybook/addon-a11y"
import addonDocs from "@storybook/addon-docs"
import {
  DocsContainer,
  type DocsContainerProps,
} from "@storybook/addon-docs/blocks"
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes"
import { GLOBALS_UPDATED } from "storybook/internal/core-events"

import { TooltipProvider } from "../src/components/ui/tooltip"
import { ComponentPage } from "../src/docs/page"
import { DocsTheme } from "../src/docs/theme-context"
import addonFocus from "./focus"
import addonModes from "./modes"
import { pucheroTheme, type ThemeName } from "./theme"

// The project's CSS: Tailwind, theme.css and the fonts.
import "../src/styles/tailwind.css"
import "./docs.css"

function applyTheme(theme: ThemeName) {
  document.documentElement.setAttribute("data-theme", theme)
}

// The toolbar switch only reaches stories. This wrapper makes the docs pages
// follow it too: it reads the selected theme, listens for changes, sets
// data-theme on <html> and gives Storybook's own docs styling puchero's colors
// and font in that theme.
function ThemedDocsContainer(
  props: React.PropsWithChildren<DocsContainerProps>
) {
  const { context } = props
  const [theme, setTheme] = React.useState<ThemeName>(() => {
    // The store isn't in Storybook's public types, so it's read defensively.
    const store = (
      context as unknown as {
        store?: { userGlobals?: { globals?: { theme?: string } } }
      }
    ).store
    return store?.userGlobals?.globals?.theme === "dark" ? "dark" : "light"
  })

  React.useEffect(() => {
    const onGlobals = ({ globals }: { globals: { theme?: string } }) =>
      setTheme(globals.theme === "dark" ? "dark" : "light")
    context.channel.on(GLOBALS_UPDATED, onGlobals)
    return () => context.channel.off(GLOBALS_UPDATED, onGlobals)
  }, [context.channel])

  React.useEffect(() => applyTheme(theme), [theme])

  const docsTheme = React.useMemo(() => pucheroTheme(theme), [theme])

  return (
    <DocsTheme value={theme}>
      <DocsContainer {...props} theme={docsTheme} />
    </DocsTheme>
  )
}

export default definePreview({
  // Storybook runs the last one's checks first, so the focus check comes after
  // axe: moving the focus can close an open menu.
  addons: [addonFocus(), addonModes(), addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    // Tooltips need a provider around the app, as shadcn's docs ask; pilota
    // wraps its app in one too.
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
    // Adds a light/dark switch to the toolbar. It sets data-theme on <html>,
    // the same marker pilota uses and theme.css listens for.
    withThemeByDataAttribute<ReactRenderer>({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
      attributeName: "data-theme",
    }),
  ],
  parameters: {
    // Hide every control unless a story lists it, so none is shown that does
    // nothing. See src/docs/controls.ts.
    controls: { include: [] },
    docs: {
      container: ThemedDocsContainer,
      page: ComponentPage,
    },
    // 'error' makes any accessibility violation fail the story's test,
    // in Storybook and in `npx vitest run --project=storybook`.
    a11y: {
      test: "error",
    },
  },
})
