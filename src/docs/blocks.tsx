/*
 * Small components for the docs pages. Every sample is drawn with the live
 * CSS variable, and every value shown is read from the page, so the docs
 * can't drift from theme.css.
 */
import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"

import { cn } from "cn"

/* Tells React to read the values again when the theme marker on <html>
   changes, or when Vite reloads a CSS file during development. */
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class", "style"],
  })
  import.meta.hot?.on("vite:afterUpdate", onChange)
  return () => {
    observer.disconnect()
    import.meta.hot?.off("vite:afterUpdate", onChange)
  }
}

/* The value of a variable as the browser sees it on <html>. */
function useCssVar(name: string) {
  return React.useSyncExternalStore(
    subscribeToTheme,
    () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue(`--${name}`)
        .trim(),
    () => ""
  )
}

/* One computed style property of an element, e.g. its font size in px.
   Pass the element from useState's setter used as a ref. */
type Measured =
  | "fontSize"
  | "fontWeight"
  | "lineHeight"
  | "width"
  | "columnGap"
  | "borderTopLeftRadius"

function useComputedOf(element: HTMLElement | null, property: Measured) {
  return React.useSyncExternalStore(
    subscribeToTheme,
    () => (element ? getComputedStyle(element)[property] : ""),
    () => ""
  )
}

function useComputed<T extends HTMLElement>(property: Measured) {
  const [element, setElement] = React.useState<T | null>(null)
  return [setElement, useComputedOf(element, property)] as const
}

const mono = "font-mono text-xs text-muted-foreground"

/* One line of a <dl>: a part's name and its measured value. */
export function Measurement({
  label,
  of,
  property,
}: {
  label: string
  of: HTMLElement | null
  property: Measured
}) {
  const value = useComputedOf(of, property)
  return (
    <>
      <dt>{label}</dt>
      <dd className={mono}>{value}</dd>
    </>
  )
}

/* Colors */

type Swatch = { name: string; foreground?: string; note?: string }

function ColorSwatch({ name, foreground, note }: Swatch) {
  const value = useCssVar(name)
  const fgValue = useCssVar(foreground ?? name)
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex size-14 shrink-0 items-center justify-center rounded-lg border border-border text-sm font-medium"
        style={{
          background: `var(--${name})`,
          color: foreground ? `var(--${foreground})` : undefined,
        }}
      >
        {foreground ? "Aa" : null}
      </div>
      <div className="min-w-0 text-sm text-foreground">
        <div className="font-medium">--{name}</div>
        <div className={mono}>{value}</div>
        {foreground ? (
          <div className={mono}>
            text: --{foreground} · {fgValue}
          </div>
        ) : null}
        {note ? (
          <div className="text-xs text-muted-foreground">{note}</div>
        ) : null}
      </div>
    </div>
  )
}

export function ColorGroup({ swatches }: { swatches: Swatch[] }) {
  return (
    <Unstyled>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {swatches.map((s) => (
          <ColorSwatch key={s.name} {...s} />
        ))}
      </div>
    </Unstyled>
  )
}

const HUES = [
  "base",
  "red",
  "orange",
  "yellow",
  "green",
  "cyan",
  "blue",
  "purple",
  "magenta",
]
const STEPS = [
  50, 100, 150, 200, 300, 400, 500, 600, 700, 800, 850, 900, 950,
].map(String)

function PaletteStep({ name, label }: { name: string; label: string }) {
  const value = useCssVar(name)
  return (
    <div>
      <div
        className="h-10 rounded-lg border border-border"
        style={{ background: `var(--${name})` }}
      />
      <div className="mt-1 text-xs font-medium">{label}</div>
      <div className={mono}>{value}</div>
    </div>
  )
}

export function Palette() {
  return (
    <Unstyled>
      <div className="my-4 flex flex-col gap-6 text-foreground">
        {HUES.map((hue) => (
          <div key={hue}>
            <div className="mb-2 text-sm font-medium">--{hue}-*</div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(4.25rem,1fr))] gap-x-2 gap-y-3">
              {hue === "base" && <PaletteStep name="paper" label="--paper" />}
              {STEPS.map((step) => (
                <PaletteStep key={step} name={`${hue}-${step}`} label={step} />
              ))}
              {hue === "base" && <PaletteStep name="ink" label="--ink" />}
            </div>
          </div>
        ))}
      </div>
    </Unstyled>
  )
}

/* Type */

export function FontSample({
  variable,
  label,
  text = `${label}: The quick brown fox jumps over the lazy dog`,
}: {
  variable: string
  label: string
  text?: string
}) {
  const value = useCssVar(variable)
  return (
    <Unstyled>
      <div className="my-4 rounded-lg border border-border bg-background p-4 text-foreground">
        <div
          className={cn(
            "text-2xl",
            variable === "font-heading" && "font-bold",
            // The tighter spacing of large text would turn Lilex's joined signs off.
            variable === "font-mono" && "text-lg"
          )}
          style={{ fontFamily: `var(--${variable})` }}
        >
          {text}
        </div>
        <div className={mono}>
          --{variable}: {value}
        </div>
      </div>
    </Unstyled>
  )
}

// Full class names, so Tailwind finds and generates each one.
const TEXT_SIZES = [
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
] as const

function TypeRow({ className }: { className: string }) {
  const [element, setElement] = React.useState<HTMLDivElement | null>(null)
  const size = useComputedOf(element, "fontSize")
  const lineHeight = useComputedOf(element, "lineHeight")
  return (
    <div className="flex items-baseline gap-4 border-b border-border py-2 last:border-b-0">
      <code className={`${mono} w-24 shrink-0`}>{className}</code>
      <code className={`${mono} w-36 shrink-0`}>
        {size} / {lineHeight}
      </code>
      <div ref={setElement} className={`${className} truncate text-foreground`}>
        Visits this week
      </div>
    </div>
  )
}

export function TypeScale() {
  return (
    <Unstyled>
      <div className="my-4 rounded-lg border border-border bg-background px-4 py-2">
        {TEXT_SIZES.map((c) => (
          <TypeRow key={c} className={c} />
        ))}
      </div>
    </Unstyled>
  )
}

/* Spacing and corners */

// Full class names again, for the same reason.
const SPACING_STEPS = [
  ["w-1", 1],
  ["w-2", 2],
  ["w-3", 3],
  ["w-4", 4],
  ["w-6", 6],
  ["w-8", 8],
  ["w-12", 12],
  ["w-16", 16],
] as const

function SpacingRow({ className, step }: { className: string; step: number }) {
  const [ref, width] = useComputed<HTMLDivElement>("width")
  return (
    <div className="flex items-center gap-4 py-1">
      <code className={`${mono} w-16 shrink-0`}>{step}</code>
      <code className={`${mono} w-16 shrink-0`}>{width}</code>
      <div ref={ref} className={`${className} h-3 bg-primary`} />
    </div>
  )
}

export function SpacingScale() {
  const unit = useCssVar("spacing")
  return (
    <Unstyled>
      <div className="my-4 rounded-lg border border-border bg-background p-4 text-foreground">
        <div className={`${mono} mb-2`}>--spacing: {unit}</div>
        {SPACING_STEPS.map(([c, n]) => (
          <SpacingRow key={c} className={c} step={n} />
        ))}
      </div>
    </Unstyled>
  )
}

function Corner({
  label,
  note,
  children,
}: {
  label: string
  note: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-24 items-center">{children}</div>
      <div className="text-xs">
        <div className="font-medium">{label}</div>
        <div className="text-muted-foreground">{note}</div>
      </div>
    </div>
  )
}

/* 2px is hard to see at its real size, so it's also drawn larger. */
export function Corners() {
  const [ref, radius] = useComputed<HTMLDivElement>("borderTopLeftRadius")
  return (
    <Unstyled>
      <div className="my-4 grid gap-6 rounded-lg border border-border bg-background p-4 text-foreground sm:grid-cols-3">
        <Corner label={`The corner, ${radius}`} note="Buttons, fields, boxes">
          <div
            ref={ref}
            className="size-16 rounded-md border border-foreground bg-muted"
          />
        </Corner>
        <Corner label="The same, 12 times larger" note="Only to see its shape">
          <div className="size-24 overflow-hidden">
            <div className="size-36 rounded-[calc(var(--radius)*12)] border-12 border-foreground bg-muted" />
          </div>
        </Corner>
        <Corner label="rounded-full" note="Logos, avatars, dots, switches">
          <div className="size-16 rounded-full border border-foreground bg-muted" />
        </Corner>
      </div>
    </Unstyled>
  )
}

/* Icons */

export function IconGrid({
  icons,
}: {
  icons: {
    name: string
    Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  }[]
}) {
  return (
    <Unstyled>
      <div className="my-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {icons.map(({ name, Icon }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background p-3 text-foreground"
          >
            <Icon className="size-4" aria-hidden />
            <code className={mono}>{name}</code>
          </div>
        ))}
      </div>
    </Unstyled>
  )
}

/* A framed area for live examples, in the theme's own colors.
   Each block is wrapped in Storybook's Unstyled, so its docs typography
   doesn't override the theme's sizes. */
export function Example({ children }: { children: React.ReactNode }) {
  return (
    <Unstyled>
      <div className="my-4 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-background p-4 text-foreground">
        {children}
      </div>
    </Unstyled>
  )
}
