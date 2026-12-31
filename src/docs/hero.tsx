/* The picture at the top of the Introduction: the logos on slanted lines,
   moving like a ticker. It's only decoration, so screen readers skip it. */
import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { Pause, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Logo, Mark, type App } from "../templates/logo"

const APPS: App[] = [
  "puchero",
  "pilota",
  "fideo",
  "titulares",
  "skills",
  "cuellar.fr",
]
// Enough lines for a screen 4000px wide. Narrower ones hide the rest.
const ROWS = Array.from({ length: 36 }, (_, row) => row)

// Each line starts with a different logo, so the same ones don't sit side by side.
// The same twelve logos come twice: when the first twelve have gone by, the second
// twelve are in their place, and the animation starts again without a jump.
// Each line is turned around its own middle. At 30 degrees, lines 72px apart
// (h-18) cross the frame every 144px, and 840px is enough to go from its top
// to its bottom.
function Line({ row }: { row: number }) {
  const logos = [...APPS, ...APPS, ...APPS, ...APPS].map(
    (_, i) => APPS[(i + row) % APPS.length]
  )
  return (
    <div
      className="absolute top-1/2 flex h-18 w-[840px] -translate-1/2 -rotate-30 items-center overflow-hidden border-t border-border"
      style={{ left: `calc(50% + ${(row - (ROWS.length - 1) / 2) * 144}px)` }}
    >
      <div
        className="hero-line flex w-max"
        style={{
          animationDirection: row % 2 ? "reverse" : "normal",
          animationDelay: `${row * -7}s`,
        }}
      >
        {logos.map((app, i) => (
          <div key={i} className="shrink-0 pr-16">
            <Logo app={app} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  const [paused, setPaused] = React.useState(false)
  return (
    <Unstyled>
      <div
        data-paused={paused || undefined}
        className="hero overflow-hidden border-b border-border bg-background text-foreground"
      >
        <div aria-hidden="true" className="select-none">
          {ROWS.map((row) => (
            <Line key={row} row={row} />
          ))}
        </div>
        <Button
          variant="outline"
          size="icon-sm"
          className="absolute right-3 bottom-3 bg-background motion-reduce:hidden"
          aria-label={paused ? "Play the animation" : "Pause the animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      </div>
    </Unstyled>
  )
}

/* The pot before the Introduction's title, which makes the two a large logo:
   the circle grows as much as the name does. */
export function TitleMark() {
  return (
    <span
      aria-hidden="true"
      className="title-mark mr-1 inline-block [zoom:1.55] align-middle"
    >
      <Mark app="puchero" />
    </span>
  )
}
