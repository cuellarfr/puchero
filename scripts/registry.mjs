// Writes registry.json, the list that `npx shadcn add cuellarfr/puchero/<item>`
// reads. Run it with `npm run registry`; `npm run registry -- --check` only
// says whether registry.json is up to date (the tests run that).
//
// It reads each component's imports to fill in two lists:
// - registryDependencies: other puchero items it needs, as full addresses
//   pinned to this version's tag. shadcn doesn't pass a tag on to the items
//   an item links to, and a bare name such as "button" would install
//   shadcn's own button instead of puchero's.
// - dependencies: npm packages, at the versions in package.json.
//
// To add a component: install it, write its story, add a line to UI below,
// and run `npm run registry`.

import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
const versions = { ...pkg.dependencies, ...pkg.devDependencies }
const REPO = "cuellarfr/puchero"
const tag = `v${pkg.version}`
const address = (name) => `${REPO}/${name}#${tag}`

// One line per component: its name and what it's for.
const UI = {
  accordion: "Headings that open and close the text under them.",
  alert: "A short message in the page, plain or destructive.",
  "alert-dialog": "A question to answer before something that can't be undone.",
  avatar: "A small round picture of a person, or their initials.",
  badge: "A one- or two-word label, such as New or Draft.",
  breadcrumb: "Links to the pages above this one.",
  button:
    "Buttons in five variants and five sizes, with buttonVariants for links.",
  "button-group": "Buttons that belong together, joined in a row.",
  calendar: "A month to pick a day or a range of days from.",
  card: "A box that groups related content, with a title and an action.",
  chart: "Recharts charts styled by the theme's chart colors.",
  checkbox: "A box to tick, for several choices or one yes or no.",
  combobox: "A list to search and pick from, one value or several.",
  "detail-list":
    "puchero's own: labels and values about one thing, one pair per line.",
  dialog: "A small window over the page, for a short task.",
  drawer: "A panel from the edge that people can swipe away, for phones.",
  "dropdown-menu": "A list of actions or options that opens from a button.",
  empty: "What a page or panel shows when it has nothing yet.",
  field: "A form field: label, control, description and error together.",
  "filter-chip":
    "puchero's own: one active filter, as a button that removes it.",
  input: "A one-line text field.",
  "input-group": "A text field with an icon, a word or a button inside it.",
  label: "A label for a form control.",
  "margin-note":
    "puchero's own: a short remark in grey, beside a chart or below it.",
  "navigation-menu": "A site's main links, some with a panel of more links.",
  pagination: "Links to the pages of a long list.",
  popover: "A small panel next to its button.",
  progress: "A progress bar, with or without its value as text.",
  "radio-group": "A few choices, all in view, to pick one from.",
  select: "A list to pick one value from.",
  separator: "A thin line between groups.",
  sheet: "A panel that slides in from an edge, as a dialog.",
  sidebar:
    "The app's side menu, which folds to icons and is a sheet on phones.",
  skeleton: "A placeholder shape while content loads.",
  slider: "A handle on a line, to pick a rough number or a range.",
  sonner: "Toasts: short messages that leave by themselves.",
  "sort-button":
    "puchero's own: a table heading button that shows the sort order.",
  spinner: "A small turning icon while something loads.",
  "stat-strip":
    "puchero's own: key numbers in one strip, each with a label and a comparison.",
  "status-dot":
    "puchero's own: a small dot with a few words, such as 3 online.",
  switch: "Turns one setting on or off right away.",
  table: "Rows and columns of data.",
  "table-bar":
    "puchero's own: the line under a table row, drawn as a bar for its number.",
  tabs: "Tabs that switch between panels, or a line of filters.",
  textarea: "A text field with several lines.",
  toggle: "A button that stays on until it's pressed again.",
  "toggle-group": "Toggles in a row, to pick one or several.",
  tooltip: "A short label shown on hover and focus.",
}

const HOOKS = { "use-mobile": "Says whether the window is phone-sized." }

// The theme goes to a fixed path in each project, because a plain CSS file
// has no components.json alias to follow.
const THEMES = {
  theme: ["src/styles/theme.css", "pilota and other React apps"],
  "theme-fideo": ["src/theme.css", "Fideo"],
  "theme-blog": [
    "assets/css/theme.css",
    "the blog and portfolio at cuellar.fr",
  ],
}

// Every installed component must be listed, so none is left out by mistake.
const installed = readdirSync(join(root, "src/components/ui"))
  .filter((f) => f.endsWith(".tsx") && !f.endsWith(".stories.tsx"))
  .map((f) => f.replace(".tsx", ""))
const missing = installed.filter((name) => !UI[name])
if (missing.length) {
  console.error(
    `Add these to UI in scripts/registry.mjs: ${missing.join(", ")}`
  )
  process.exit(1)
}

function needs(file) {
  const source = readFileSync(join(root, file), "utf8")
  const items = new Set()
  const packages = new Set()
  for (const [, from] of source.matchAll(/from ["']([^"']+)["']/g)) {
    if (from.startsWith("@/components/ui/")) items.add(from.split("/").pop())
    else if (from.startsWith("@/hooks/")) items.add(from.split("/").pop())
    else if (from.startsWith("@/") || from.startsWith(".")) continue
    else {
      const parts = from.split("/")
      const name = from.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
      if (name === "react" || name === "react-dom") continue // the project's own
      packages.add(name)
    }
  }
  return {
    ...(items.size && { registryDependencies: [...items].sort().map(address) }),
    ...(packages.size && { dependencies: [...packages].sort().map(npm) }),
  }
}

function npm(name) {
  if (!versions[name]) throw new Error(`${name} isn't in package.json`)
  return `${name}@${versions[name]}`
}

const items = [
  ...Object.entries(THEMES).map(([name, [target, who]]) => ({
    name,
    type: "registry:file",
    title: name === "theme" ? "Theme" : `Theme for ${who}`,
    description: `puchero's colors, type, corners and spacing as plain CSS variables, for ${who}. Light on :root, dark with data-theme="dark" or the class "dark".`,
    files: [
      {
        path: "src/styles/theme.css",
        type: "registry:file",
        target: `~/${target}`,
      },
    ],
  })),
  {
    name: "tailwind",
    type: "registry:file",
    title: "Tailwind setup",
    description:
      "Maps the theme's variables to Tailwind classes. Install it first in a React app; it brings the theme with it.",
    registryDependencies: [address("theme")],
    dependencies: [
      "tw-animate-css",
      "shadcn",
      "@fontsource-variable/ibm-plex-sans",
      "@fontsource-variable/newsreader",
      "@fontsource-variable/lilex",
    ].map(npm),
    files: [
      {
        path: "src/styles/tailwind.css",
        type: "registry:file",
        target: "~/src/styles/tailwind.css",
      },
    ],
  },
  ...Object.entries(HOOKS).map(([name, description]) => {
    const path = `src/hooks/${name}.ts`
    return {
      name,
      type: "registry:hook",
      title: name,
      description,
      ...needs(path),
      files: [{ path, type: "registry:hook" }],
    }
  }),
  ...Object.entries(UI).map(([name, description]) => {
    const path = `src/components/ui/${name}.tsx`
    const title = name[0].toUpperCase() + name.slice(1).replace("-", " ")
    return {
      name,
      type: "registry:ui",
      title,
      description,
      ...needs(path),
      files: [{ path, type: "registry:ui" }],
    }
  }),
]

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "puchero",
  homepage: `https://github.com/${REPO}`,
  items,
}
const json = JSON.stringify(registry, null, 2) + "\n"
const file = join(root, "registry.json")

if (process.argv.includes("--check")) {
  let current = ""
  try {
    current = readFileSync(file, "utf8")
  } catch {
    // missing counts as out of date
  }
  if (current !== json) {
    console.error("registry.json is out of date: run `npm run registry`.")
    process.exit(1)
  }
  console.log("registry.json is up to date.")
} else {
  writeFileSync(file, json)
  console.log(`registry.json: ${items.length} items, pinned to ${tag}.`)
}
