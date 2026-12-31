// Fills in the block of values at the top of DESIGN.md from theme.css. Run it
// with `npm run design` after changing the theme; `npm run design -- --check`
// only says whether DESIGN.md is up to date (the tests run that).
//
// DESIGN.md is a file AI tools read to learn how a project should look. Its
// format is public: https://github.com/google-labs-code/design.md. The text
// under the block is written by hand.

import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const css = readFileSync(join(root, "src/styles/theme.css"), "utf8")
  // Without comments, so a brace or a variable in one isn't read.
  .replace(/\/\*[\s\S]*?\*\//g, "")
  // Without high contrast mode, whose colors are the reader's own.
  .replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*\s*\}/g, "")

// Every variable of the light theme, then the same with dark's on top.
const light = {}
const darkOnly = {}
for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const into = selector.includes("dark") ? darkOnly : light
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g))
    into[name] = value.trim()
}
const dark = { ...light, ...darkOnly }

function read(theme, name) {
  const value = theme[name]
  if (!value) throw new Error(`--${name} isn't in theme.css`)
  const other = value.match(/^var\(--([\w-]+)\)$/)
  return other ? read(theme, other[1]) : value
}

const HUES = ["red", "yellow", "green", "cyan", "blue", "purple", "magenta"]
const COLORS = [
  ...["background", "foreground", "popover", "popover-foreground"],
  ...["primary", "primary-foreground", "secondary", "secondary-foreground"],
  ...["muted", "muted-foreground", "accent", "accent-foreground"],
  ...["destructive", "success", "warning", "info"],
  ...["link", "link-underline", "marker", "highlight", "highlight-foreground"],
  ...["border", "input", "ring"],
  ...HUES.flatMap((hue) => [`${hue}-subtle`, `${hue}-subtle-foreground`]),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `chart-${n}`),
]

// What each text size is for: its size in theme.css, its font and its weight.
const TYPE = {
  "article-title": ["4xl", "heading", 700],
  "page-title": ["2xl", "heading", 700],
  "section-title": ["lg", "heading", 700],
  logo: ["lg", "heading", 800],
  "top-bar-title": ["base", "sans", 600],
  "key-number": ["2xl", "sans", 600],
  body: ["xs", "sans", 400],
  code: ["xs", "mono", 400],
}

const px = (rem) => `${parseFloat(rem) * 16}px`
const unit = parseFloat(read(light, "spacing")) * 16
// The first name without "Variable" is what the font is called elsewhere.
const font = (name) =>
  read(light, `font-${name}`)
    .split(",")
    .map((f) => f.trim().replaceAll('"', ""))
    .find((f) => !f.endsWith("Variable"))

const lines = [
  "version: alpha",
  "name: puchero",
  "description: Ink on warm paper, thin lines and few boxes, with orange only for what's current.",
  "colors:",
]
for (const [name, theme] of Object.entries({ light, dark })) {
  lines.push(`  ${name}:`)
  for (const color of COLORS)
    lines.push(`    ${color}: "${read(theme, color)}"`)
}
lines.push("typography:")
for (const [name, [size, family, weight]] of Object.entries(TYPE)) {
  lines.push(
    `  ${name}:`,
    `    fontFamily: ${font(family)}`,
    `    fontSize: ${px(read(light, `text-${size}`))}`,
    `    fontWeight: ${weight}`,
    `    lineHeight: ${read(light, `text-${size}--line-height`)}`
  )
  if (/^\d?xl$/.test(size))
    lines.push(`    letterSpacing: ${read(light, "heading-tracking")}`)
}
lines.push("rounded:", `  md: ${read(light, "radius")}`)
lines.push("spacing:", `  unit: ${unit}px`)
for (const [name, n] of Object.entries({ sm: 2, md: 4, lg: 8 }))
  lines.push(`  ${name}: ${n * unit}px`)

const component = (name, background, text, more) =>
  lines.push(
    `  ${name}:`,
    `    backgroundColor: "{colors.light.${background}}"`,
    `    textColor: "{colors.light.${text}}"`,
    `    typography: "{typography.body}"`,
    `    rounded: "{rounded.md}"`,
    ...more
  )
const control = [`    height: ${7 * unit}px`, `    padding: "{spacing.sm}"`]
lines.push("components:")
component("button-primary", "primary", "primary-foreground", control)
component("button-secondary", "secondary", "secondary-foreground", control)
component("input", "background", "foreground", control)
component("card-box", "background", "foreground", [
  `    padding: "{spacing.md}"`,
])
component("row-selected", "highlight", "highlight-foreground", [])

const file = join(root, "DESIGN.md")
const current = readFileSync(file, "utf8")
const next = current.replace(
  /^---\n[\s\S]*?\n---\n/,
  () => `---\n${lines.join("\n")}\n---\n`
)

if (process.argv.includes("--check")) {
  if (current !== next) {
    console.error("DESIGN.md is out of date: run `npm run design`.")
    process.exit(1)
  }
  console.log("DESIGN.md is up to date.")
} else {
  writeFileSync(file, next)
  console.log(`DESIGN.md: ${COLORS.length} colors in light and dark.`)
}
