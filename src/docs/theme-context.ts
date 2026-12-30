import * as React from "react"

/* The theme picked in the toolbar, for the parts of a docs page that need its
   name. .storybook/preview.tsx fills it in. */
export const DocsTheme = React.createContext<"light" | "dark">("light")
