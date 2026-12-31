/* The samples on the Brand page. */
import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"

import { cn } from "cn"

import { Logo, Mark, type App } from "../templates/logo"
import { Measurement } from "./blocks"

const APPS: App[] = [
  "puchero",
  "pilota",
  "fideo",
  "titulares",
  "skills",
  "cuellar.fr",
]

const panel =
  "flex min-h-32 items-center justify-center rounded-lg border border-border bg-background p-6 text-foreground"

/* Each logo, larger than in use, in the current theme. */
export function Logos() {
  return (
    <Unstyled>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {APPS.map((app) => (
          // With an odd number, the last one takes the whole row.
          <div key={app} className={cn(panel, "sm:last:odd:col-span-2")}>
            <div className="[zoom:2] max-sm:[zoom:1.5]">
              <Logo app={app} />
            </div>
          </div>
        ))}
      </div>
    </Unstyled>
  )
}

// theme.css switches the whole page, not a part of it, so these set the same
// palette colors that its light and dark themes use.
const THEMES = {
  light: {
    "--background": "var(--paper)",
    "--foreground": "var(--ink)",
    "--border": "var(--base-200)",
  },
  dark: {
    "--background": "var(--ink)",
    "--foreground": "var(--base-200)",
    "--border": "var(--base-800)",
  },
}

/* The logos at their real size, in light and in dark. */
export function LogosInBothThemes() {
  return (
    <Unstyled>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {Object.entries(THEMES).map(([theme, colors]) => (
          <div
            key={theme}
            style={colors as React.CSSProperties}
            className={cn(panel, "flex-col items-start gap-6")}
          >
            {APPS.map((app) => (
              <Logo key={app} app={app} />
            ))}
          </div>
        ))}
      </div>
    </Unstyled>
  )
}

/* The mark alone, with a name for screen readers. */
export function Marks() {
  return (
    <Unstyled>
      <div className={cn(panel, "my-4 gap-6")}>
        {APPS.map((app) => (
          <Mark key={app} app={app} role="img" aria-label={app} />
        ))}
      </div>
    </Unstyled>
  )
}

/* The parts of the logo, measured from one drawn on the page. */
export function LogoParts() {
  const [logo, setLogo] = React.useState<HTMLElement | null>(null)
  const name = logo?.firstElementChild as HTMLElement | null
  const circle = name?.firstElementChild as HTMLElement | null
  const drawing = circle?.firstElementChild as HTMLElement | null
  return (
    <Unstyled>
      <div className="my-4 flex flex-wrap items-center gap-x-12 gap-y-6 rounded-lg border border-border bg-background p-6 text-foreground">
        <div ref={setLogo}>
          <Logo app="puchero" />
        </div>
        <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-xs">
          <Measurement label="Circle" of={circle} property="width" />
          <Measurement label="Drawing" of={drawing} property="width" />
          <Measurement label="Space" of={name} property="columnGap" />
          <Measurement label="Name" of={name} property="fontSize" />
          <Measurement label="Weight" of={name} property="fontWeight" />
        </dl>
      </div>
    </Unstyled>
  )
}
