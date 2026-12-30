# puchero

Carlos Cuellar's personal design system, built from public
[shadcn/ui](https://ui.shadcn.com) (MIT). Its first user is the stats app, pilota.

## Stack

- **Vite** serves and bundles the code. **React** and **TypeScript** for the components.
- **shadcn**, Mira style (`base-mira` in `components.json`), on
  [Base UI](https://base-ui.com), with Lucide icons, the IBM Plex Sans, Newsreader and Lilex fonts, and Flexoki colors.
- **Tailwind 4** for styles, reading the theme through `src/styles/tailwind.css`.
- **Storybook 11** shows each component and its docs. Its Vitest addon runs each
  story as a test in a headless Chromium, with accessibility checks (axe) that
  fail the test on any violation.

## Theme

`src/styles/theme.css` holds every variable (color, fonts, corners, spacing)
as plain CSS, with no Tailwind syntax, so any site can load it:

- Light values are on `:root`. Dark values apply with `data-theme="dark"` or
  `class="dark"` on `<html>`. There's no `prefers-color-scheme` rule: each
  project sets the marker itself.
- `src/styles/tailwind.css` imports the theme and turns each variable into
  Tailwind classes (`--page` → `bg-page`). React projects import this file.
- `theme-check.html` loads only `theme.css`. Open it straight from the folder
  to check the theme on its own, in light and both dark markers.

The colors are from [Flexoki](https://stephango.com/flexoki) by Steph Ango
(MIT). `theme.css` starts with its full palette, then says what each role uses. Orange marks what's current and
nothing else, and links are ink with an underline. Every corner is 2px. Titles
are Newsreader in bold, app logos are heavier still, and everything else is
IBM Plex Sans, including the page title in the top bar. Code is Lilex. Sizes have Tailwind's names with larger values. The 0.25rem spacing unit is Tailwind's default.

## Docs

Storybook starts with an Introduction, Install, DESIGN.md and the Changelog,
then has pages for Brand, Color, Type, Spacing and
corners, and Icons (`src/docs/*.mdx`). Their samples use the live variables and read
their values from the page, so they follow `theme.css`. The toolbar switch sets
`data-theme` on stories and docs pages alike.

Templates (`src/templates/`) are whole pages to copy into a project and change:
a dashboard, a blog post, a gallery, a sign-in page and error pages. They aren't in the
registry, so copy the file.

[DESIGN.md](DESIGN.md) explains the look in one file, for AI tools, in a
[public format](https://github.com/google-labs-code/design.md). `npm run design`
fills in its values from `theme.css`; the text is written by hand. It's also at
puchero.cuellar.fr/files/DESIGN.md.

## Commands

```sh
npm install                          # install everything
npm run storybook                    # Storybook at http://localhost:6006
npm test                             # registry and DESIGN.md checks, then every story in light and dark
npx vitest run --project=storybook   # light only (storybook-dark for dark)
npx tsc -b                           # type check
npx shadcn@latest add <component>    # add a component from public shadcn
npm run registry                     # rewrite registry.json after adding one
npm run design                       # rewrite DESIGN.md's values after changing the theme
npm run icons                        # refresh the Icons page's search words after updating Lucide
npx changeset                        # describe a change, for the next version
npm run release                      # turn those into a version and changelog
```

The first time you run the tests on a new computer, Playwright may need its
browser: `npx playwright install chromium`.

## Installing in a project

puchero is a shadcn registry: `registry.json` lists what other projects can
install, and `npx shadcn add` copies the source into them. The repo is
private, so each computer needs `gh auth login` once. Netlify needs nothing,
because the copied files are committed in the project.

Always name a version tag, so every project knows which puchero it has:

```sh
# pilota, or another React app with shadcn: Tailwind setup and theme first
npx shadcn@latest add cuellarfr/puchero/tailwind#v0.5.0

# then the components it uses; each one brings the others it needs
npx shadcn@latest add cuellarfr/puchero/button#v0.5.0 cuellarfr/puchero/sidebar#v0.5.0

# the theme alone, for projects without React
npx shadcn@latest add cuellarfr/puchero/theme-fideo#v0.5.0   # → src/theme.css
npx shadcn@latest add cuellarfr/puchero/theme-blog#v0.5.0    # → assets/css/theme.css
```

To update, look at the difference first, then overwrite:

```sh
npx shadcn@latest add cuellarfr/puchero/button#v0.5.0 --diff
npx shadcn@latest add cuellarfr/puchero/button#v0.5.0 --overwrite
```

Don't edit installed files in a project: change them here, release, and
install again. `npx shadcn@latest view cuellarfr/puchero/<item>` shows what an
item would install.

The `theme` item goes to `src/styles/theme.css`; the Fideo and blog items
install the same file at their own paths, because a plain CSS file has no
components.json alias to follow.

## Releasing a version

1. With each change, run `npx changeset`: pick patch, minor or major and
   write a line about it. Commit the file it makes in `.changeset/`.
2. When you're ready to release, run `npm run release`. Changesets sets the
   new version in `package.json` and adds to `CHANGELOG.md`, then
   `scripts/registry.mjs` pins every link in `registry.json` to the new tag.
   shadcn doesn't pass a tag on to the items an item needs, so each link
   carries its own.
3. Commit, then `npx changeset tag` adds the tag, such as `v0.1.0`.
4. Push the commit and the tag: `git push --follow-tags`.

## Components

Each component is `src/components/ui/<name>.tsx`, installed from public shadcn,
with its stories in `<name>.stories.tsx`. Its docs page in
Storybook says what it is, when and how to use it, and what each story shows.
That text is in the stories file: `description.component`, `usage` and a
`note()` on each story. The layout is `src/docs/page.tsx`.

| Round           | Components                                                                            |
| --------------- | ------------------------------------------------------------------------------------- |
| Step 1          | Button                                                                                |
| Step 3, round 1 | Card, Skeleton, Spinner, Empty, Progress, Alert, Separator, Tabs, Tooltip             |
| Step 3, round 2 | Input, Label, Field, Select, Sheet                                                    |
| Step 3, round 3 | Table, Chart, Sidebar (with `src/hooks/use-mobile.ts`), and puchero's own Sort button |
| Ink and paper   | puchero's own Table bar, Stat strip and Margin note                                   |
| Step 7, round 1 | Badge, Dropdown menu, and puchero's own Filter chip, Detail list and Status dot       |
| Step 7, round 2 | Dialog, Alert dialog, Popover, Calendar and Toast (`sonner.tsx`)                      |
| Step 7, round 3 | Checkbox, Radio group, Switch, Textarea, Input group, Combobox and Slider             |
| Step 7, round 4 | Breadcrumb, Pagination, Accordion, Avatar and Drawer                                  |
| Step 7, round 5 | Toggle, Toggle group, Button group and Navigation menu                                |

Every story is tested twice, in light and dark, with the accessibility checks.
No story is marked `a11y: { test: "todo" }`. If one ever is, its comment says
which color fails and why.

### Changes to shadcn files

The files come from public shadcn, and puchero may change them when the theme
alone can't. Each change has a `// puchero:` comment in the file. To bring in
a newer version from shadcn, look at it with
`npx shadcn@latest add <name> --diff` and carry the changes over by hand:
`--overwrite` would undo the ones below.

| File                                                                                               | Change                                                                                                                                       | Why                                                                                                                    |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `button.tsx`                                                                                       | The `link` variant uses `text-link` with an underline in `link-underline`, which turns `marker` on hover                                     | Links are ink, so the underline is what shows they're links                                                            |
| `button.tsx`                                                                                       | The `outline` variant uses `border-input` and `hover:bg-muted`, with no `bg-input` fill                                                      | `--input` is a real grey, too dark for a fill                                                                          |
| `button.tsx`                                                                                       | The `destructive` variant has the same `/10` and `/20` tints in dark as in light                                                             | The red text needs the contrast                                                                                        |
| `table.tsx`                                                                                        | A selected row uses `bg-highlight`                                                                                                           | Orange marks what's current or selected                                                                                |
| `sidebar.tsx`                                                                                      | The current menu item is `font-semibold` with a 2px `bg-marker` line on its left edge, not a fill                                            | Orange marks what's current                                                                                            |
| `sidebar.tsx`                                                                                      | `rounded-md` in place of sums based on `--radius-sm`                                                                                         | Every corner is the same                                                                                               |
| `tabs.tsx`                                                                                         | The line under the current tab is `bg-marker`                                                                                                | Orange marks what's current                                                                                            |
| `tabs.tsx`                                                                                         | No `bg-input/30` fill on the current tab in dark                                                                                             | `--input` is too dark for a fill                                                                                       |
| `card.tsx`, `sheet.tsx`                                                                            | `CardTitle` and `SheetTitle` are `font-heading text-lg font-bold`, not `text-sm font-medium`                                                 | Titles are serif, a level above body text                                                                              |
| `card.tsx`                                                                                         | A `variant`: `plain` (the default) has no background, outline or side padding, `box` has a line. No `overflow-hidden`                        | Few boxes; `overflow-hidden` cut off focus outlines                                                                    |
| `alert.tsx`                                                                                        | A line above and below in place of a box. An error's description is ink                                                                      | Few boxes; only the title needs the red                                                                                |
| `empty.tsx`                                                                                        | Serif title (`text-base font-bold`), no grey square behind the icon                                                                          | The same look as the other titles                                                                                      |
| `tabs.tsx`                                                                                         | The current tab is `font-semibold`                                                                                                           | Easier to see without color                                                                                            |
| `select.tsx`, `sheet.tsx`, `chart.tsx`                                                             | No shadow: an ink line on the list and the tooltip, a thin grey one on the sheet                                                             | Nothing has a shadow                                                                                                   |
| `chart.tsx`                                                                                        | The tooltip's numbers have no `font-mono`                                                                                                    | The mono font is only for code                                                                                         |
| `sidebar.tsx`                                                                                      | No shadow on the `floating` and `inset` variants                                                                                             | The same                                                                                                               |
| `sidebar.tsx`                                                                                      | `SidebarTrigger` has a 16px menu icon                                                                                                        | It sits in the menu, in line with the icons below it                                                                   |
| `table.tsx`                                                                                        | Ink line under the headings, which are regular weight in `text-muted-foreground`; the last row keeps its line; no padding on the outer edges | The table lines up with its title                                                                                      |
| `table.tsx`                                                                                        | The scrolling wrapper is 4px wider on each side                                                                                              | It cut off the focus outline of links at the edge                                                                      |
| `chart.tsx`                                                                                        | Axis labels use the class `recharts-cartesian-axis-tick-label`, the radar's use `recharts-polar-angle-axis-tick`, both with `!`              | shadcn's class name is from an older Recharts, and newer ones set a fixed grey inline, so the labels ignored the theme |
| `chart.tsx`                                                                                        | No outline on the band behind a hovered bar                                                                                                  | Newer Recharts versions draw a fixed grey one                                                                          |
| `chart.tsx`                                                                                        | A focus outline on the chart                                                                                                                 | It can be reached with the keyboard, but shadcn hides the outline                                                      |
| `badge.tsx`                                                                                        | `text-xs`, a 2px corner and a 12px icon                                                                                                      | It was 10px, in a pill; every corner is the same                                                                       |
| `badge.tsx`                                                                                        | `outline`, `destructive` and `link` changed as in `button.tsx`                                                                               | The same reasons                                                                                                       |
| `dropdown-menu.tsx`                                                                                | An ink line and no shadow; shortcuts in `text-xs`                                                                                            | Nothing has a shadow; 10px is too small                                                                                |
| `dialog.tsx`, `alert-dialog.tsx`, `popover.tsx`                                                    | No shadow: a thin grey line on dialogs, an ink one on a popover; serif titles, `text-lg` in dialogs and `text-base` in a popover             | The same look as the sheet and the card                                                                                |
| `alert-dialog.tsx`                                                                                 | A 16px gap at the edges on phones                                                                                                            | It touched both sides of the screen                                                                                    |
| `calendar.tsx`                                                                                     | 32px days and `text-xs` weekdays                                                                                                             | The numbers are 15px now, too large for 24px days                                                                      |
| `calendar.tsx`                                                                                     | A day is announced as "December 17", not "December 17th"                                                                                     | The name has to contain the number people see, for voice control                                                       |
| `sonner.tsx`                                                                                       | No `next-themes`; an ink line, no shadow, `text-xs`                                                                                          | The colors follow `data-theme` already                                                                                 |
| `checkbox.tsx`, `radio-group.tsx`, `switch.tsx`, `textarea.tsx`, `input-group.tsx`, `combobox.tsx` | No `bg-input` fill, 2px corners, no 10px text, focus glow `ring-ring/50`                                                                     | The same as the input and the select                                                                                   |
| `checkbox.tsx`                                                                                     | A dash when only some are ticked                                                                                                             | shadcn shows the same tick as a full one                                                                               |
| `combobox.tsx`                                                                                     | An ink line and no shadow on the list; names on the arrow, clear and remove buttons                                                          | Nothing has a shadow; screen readers said only "button"                                                                |
| `slider.tsx`                                                                                       | One number draws one handle, and `labels` names each handle                                                                                  | shadcn draws two, with no names                                                                                        |
| `slider.tsx`                                                                                       | An ink handle on an `--input` line, and a focus outline that shows                                                                           | The handle was orange, the line too pale, and the outline never appeared                                               |
| `breadcrumb.tsx`, `accordion.tsx`                                                                  | Links are ink with an underline                                                                                                              | The same as every other link                                                                                           |
| `pagination.tsx`                                                                                   | Plain links styled with `buttonVariants`, and an orange line under the current page                                                          | They stay links for screen readers; orange marks what's current                                                        |
| `accordion.tsx`                                                                                    | Lines between the items, not a box, and a focus outline                                                                                      | Few boxes; shadcn shows no focus                                                                                       |
| `accordion.tsx`                                                                                    | A disabled heading is dimmed                                                                                                                 | Base UI sets `data-disabled`, and shadcn looks for `aria-disabled`                                                     |
| `avatar.tsx`                                                                                       | Initials in `text-xs`, and 4px of overlap in a group                                                                                         | The initials were cut off                                                                                              |
| `drawer.tsx`                                                                                       | A thin grey line, a handle that shows, and a serif title                                                                                     | The same look as the sheet                                                                                             |
| `toggle.tsx`                                                                                       | Ink when it's on; size `sm` uses `text-xs/none`                                                                                              | The grey was too pale to tell on from off; 10px is too small                                                           |
| `button-group.tsx`                                                                                 | `ButtonGroupText` uses `border-input`                                                                                                        | The same line as the buttons beside it                                                                                 |
| `navigation-menu.tsx`                                                                              | An orange line under the current page; an ink line and no shadow on the panel                                                                | Orange marks what's current; nothing has a shadow                                                                      |
| `button.tsx`                                                                                       | Size `xs` uses `text-xs/none` and a 12px icon, not a fixed 10px                                                                              | 10px was smaller than body text; the sort button uses `xs`                                                             |
| `input.tsx`, `select.tsx`                                                                          | No `bg-input` fill in light or dark; the select's dark hover is `bg-muted`                                                                   | Filled fields looked disabled, and `--input` is too dark for a fill                                                    |
| `field.tsx`                                                                                        | A field in a box uses `hover:bg-muted`, not `bg-input/40`                                                                                    | `--input` is too dark for a fill                                                                                       |
| `input.tsx`, `select.tsx`, `button.tsx`                                                            | Focus glow `ring-ring/50`, not `/30`                                                                                                         | The orange glow was too pale to see                                                                                    |

### Button: usage

```tsx
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

<Button variant="outline" size="sm">Save</Button>

// A link that looks like a button: style a plain <a>.
<a href="/visits" className={cn(buttonVariants({ variant: "outline" }))}>Visits</a>
```

Don't use `<Button render={<a />} nativeButton={false}>` for links. Base UI's
Button always adds `role="button"`, so screen readers announce a button where
there's a link. Wrap `buttonVariants` in `cn` so clashing classes are removed,
as `Button` does itself.

## Notes on the setup

- shadcn's `cn` helper now comes from shadcn's own `cn` package, which replaces
  `clsx` + `tailwind-merge`. `src/lib/utils.ts` re-exports it.
- Storybook's `main.ts` and `preview.tsx` use the newer `defineMain` and
  `definePreview` format, and stories use `preview.meta()` and `meta.story()`.
- ESLint skips one React rule in `src/hooks/use-mobile.ts`, which shadcn
  ships that way.
- The sidebar order is `storySorts` in `main.ts`. Storybook 11 ignores the
  older `storySort` in `preview.tsx`.
