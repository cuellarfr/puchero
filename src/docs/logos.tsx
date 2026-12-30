/* The logos of puchero, pilota, fideo and cuellar.fr, for the Brand page. */
import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { CookingPot, Glasses, LineSquiggle } from "lucide-react"

import { cn } from "cn"

import { Measurement } from "./blocks"

/* pilota's own drawing, from its src/components/Logo.tsx: a circle with eight
   soft waves. */
function WavyCircle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 1.6C13.63 1.6 14.09 3.34 15.37 3.87C16.64 4.4 18.2 3.49 19.35 4.65C20.51 5.8 19.6 7.36 20.13 8.63C20.66 9.91 22.4 10.37 22.4 12C22.4 13.63 20.66 14.09 20.13 15.37C19.6 16.64 20.51 18.2 19.35 19.35C18.2 20.51 16.64 19.6 15.37 20.13C14.09 20.66 13.63 22.4 12 22.4C10.37 22.4 9.91 20.66 8.63 20.13C7.36 19.6 5.8 20.51 4.65 19.35C3.49 18.2 4.4 16.64 3.87 15.37C3.34 14.09 1.6 13.63 1.6 12C1.6 10.37 3.34 9.91 3.87 8.63C4.4 7.36 3.49 5.8 4.65 4.65C5.8 3.49 7.36 4.4 8.63 3.87C9.91 3.34 10.37 1.6 12 1.6Z" />
    </svg>
  )
}

// Not all the same width, so that they look the same size.
const DRAWINGS = {
  puchero: <CookingPot className="size-4.5" />,
  pilota: <WavyCircle className="size-5" />,
  fideo: <LineSquiggle className="size-5" />,
  "cuellar.fr": <Glasses className="size-5" />,
}
type App = keyof typeof DRAWINGS
const APPS = Object.keys(DRAWINGS) as App[]

function Mark({ app, ...props }: { app: App } & React.ComponentProps<"span">) {
  return (
    <span
      {...props}
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background"
    >
      {DRAWINGS[app]}
    </span>
  )
}

function Logo({ app }: { app: App }) {
  return (
    <span className="flex items-center gap-2.5 font-heading text-lg leading-none font-extrabold">
      <Mark app={app} aria-hidden="true" />
      {app}
    </span>
  )
}

const panel =
  "flex min-h-32 items-center justify-center rounded-lg border border-border bg-background p-6 text-foreground"

/* Each logo, larger than in use, in the current theme. */
export function Logos() {
  return (
    <Unstyled>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {APPS.map((app) => (
          <div key={app} className={panel}>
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
