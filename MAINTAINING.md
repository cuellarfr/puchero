# Maintaining puchero

How puchero is built, changed and released. To use it in a project, see the
[README](README.md).

## How it's put together

- `src/styles/theme.css` holds every value, as plain CSS.
  `src/styles/tailwind.css` imports it and turns each variable into Tailwind
  classes (`--page` becomes `bg-page`).
- `src/components/ui/<name>.tsx` is a component, from public shadcn or
  puchero's own. `<name>.stories.tsx` has its stories and the text of its docs
  page: `description.component`, `usage`, and a `note()` on each story. The
  layout of that page is `src/docs/page.tsx`.
- `src/docs/` has the other docs pages. Their samples use the live variables and
  read their values from the page, so they follow `theme.css`.
- `src/templates/` has whole pages to copy. They aren't in the registry.
- `registry.json` lists what other projects can install. `npm run registry`
  writes it; never edit it by hand.
- `DESIGN.md` explains the look to AI tools. `npm run design` fills in its values
  from `theme.css`; the text is written by hand.
- `theme-check.html` loads only `theme.css`. Open it straight from the folder to
  check the theme on its own, in light and both dark markers.

## Commands

```sh
npm run storybook                    # Storybook at http://localhost:6006
npm test                             # registry and DESIGN.md checks, then every story in light, dark and high contrast
npx vitest run --project=storybook   # light only (or storybook-dark, storybook-modes)
npx tsc -b                           # type check
npm run lint                         # ESLint
npx shadcn@latest add <component>    # add a component from public shadcn
npm run registry                     # rewrite registry.json after adding one
npm run design                       # rewrite DESIGN.md's values after changing the theme
npm run icons                        # refresh the Icons page's search words after updating Lucide
npm run favicons                     # redraw the PNG icons after changing public/favicon.svg
npx changeset                        # describe a change, for the next version
npm run release                      # turn those into a version and changelog
```

The first time you run the tests on a computer, Playwright may need its browser:
`npx playwright install chromium`.

Every story is tested in light, in dark, and in high contrast mode with less
motion, with accessibility checks (axe) that fail the test on any violation. No story is marked `a11y: { test: "todo" }`.
If one ever is, its comment says which color fails and why.

## Releasing a version

1. With each change, run `npx changeset`: pick patch, minor or major and
   write a line about it. Commit the file it makes in `.changeset/`.
2. When you're ready to release, run `npm run release`. Changesets sets the
   new version in `package.json` and adds to `CHANGELOG.md`, then
   `scripts/registry.mjs` pins every link in `registry.json` to the new tag.
   shadcn doesn't pass a tag on to the items an item needs, so each link
   carries its own.
3. Put the new version in the commands of the README and this file, and run
   `npm install --package-lock-only` for the lockfile.
4. Commit, then `npx changeset tag` adds the tag, such as `v0.1.0`.
5. Push the commit and the tag: `git push --follow-tags`.

Netlify builds Storybook from `main` and serves it at
[puchero.cuellar.fr](https://puchero.cuellar.fr). Its visits are counted with
pilota: the script is at the end of `.storybook/manager-head.html`.

## Installing in Carlos's projects

pilota is a React app and installs components like any other. Fideo and the blog
take only the theme, each at its own path, because a plain CSS file has no
`components.json` alias to follow:

```sh
npx shadcn@latest add cuellarfr/puchero/theme-fideo#v0.7.1   # src/theme.css
npx shadcn@latest add cuellarfr/puchero/theme-blog#v0.7.1    # assets/css/theme.css
```

Don't edit installed files there: change them here, release, and install again.

## Changes to shadcn files

The files come from public shadcn, and puchero may change them when the theme
alone can't. Each change has a `// puchero:` comment in the file. To bring in
a newer version from shadcn, look at it with
`npx shadcn@latest add <name> --diff` and carry the changes over by hand:
`--overwrite` would undo the ones below.

| File                                                                                                                     | Change                                                                                                                                       | Why                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `button.tsx`                                                                                                             | The `link` variant uses `text-link` with an underline in `link-underline`, which turns `marker` on hover                                     | Links are ink, so the underline is what shows they're links                                                            |
| `button.tsx`                                                                                                             | The `outline` variant uses `border-input` and `hover:bg-muted`, with no `bg-input` fill                                                      | `--input` is a real grey, too dark for a fill                                                                          |
| `button.tsx`                                                                                                             | The `destructive` variant has the same `/10` and `/20` tints in dark as in light                                                             | The red text needs the contrast                                                                                        |
| `table.tsx`                                                                                                              | A selected row uses `bg-highlight`                                                                                                           | Orange marks what's current or selected                                                                                |
| `sidebar.tsx`                                                                                                            | The current menu item is `font-semibold` with a 2px `bg-marker` line on its left edge, not a fill                                            | Orange marks what's current                                                                                            |
| `sidebar.tsx`                                                                                                            | `rounded-md` in place of sums based on `--radius-sm`                                                                                         | Every corner is the same                                                                                               |
| `tabs.tsx`                                                                                                               | The line under the current tab is `bg-marker`                                                                                                | Orange marks what's current                                                                                            |
| `tabs.tsx`                                                                                                               | No `bg-input/30` fill on the current tab in dark                                                                                             | `--input` is too dark for a fill                                                                                       |
| `card.tsx`, `sheet.tsx`                                                                                                  | `CardTitle` and `SheetTitle` are `font-heading text-lg font-bold`, not `text-sm font-medium`                                                 | Titles are serif, a level above body text                                                                              |
| `card.tsx`                                                                                                               | A `variant`: `plain` (the default) has no background, outline or side padding, `box` has a line. No `overflow-hidden`                        | Few boxes; `overflow-hidden` cut off focus outlines                                                                    |
| `alert.tsx`                                                                                                              | A line above and below in place of a box. An error's description is ink                                                                      | Few boxes; only the title needs the red                                                                                |
| `empty.tsx`                                                                                                              | Serif title (`text-base font-bold`), no grey square behind the icon                                                                          | The same look as the other titles                                                                                      |
| `tabs.tsx`                                                                                                               | The current tab is `font-semibold`                                                                                                           | Easier to see without color                                                                                            |
| `tabs.tsx`                                                                                                               | The current tab in the filled look has a grey outline: `--input` in light, `base-500` in dark                                                | Its background is too close to the strip's, and `--input` is under 3:1 there in dark                                   |
| `select.tsx`, `sheet.tsx`, `chart.tsx`                                                                                   | No shadow: an ink line on the list and the tooltip, a thin grey one on the sheet                                                             | Nothing has a shadow                                                                                                   |
| `sheet.tsx`                                                                                                              | The close button is outlined, 28px and level with the title, which leaves room for it                                                        | shadcn's small icon with no border was easy to miss, and long titles ran under it                                      |
| `chart.tsx`                                                                                                              | The tooltip's numbers have no `font-mono`                                                                                                    | The mono font is only for code                                                                                         |
| `sidebar.tsx`                                                                                                            | No shadow on the `floating` and `inset` variants                                                                                             | The same                                                                                                               |
| `sidebar.tsx`                                                                                                            | `SidebarTrigger` has a 16px menu icon                                                                                                        | It sits in the menu, in line with the icons below it                                                                   |
| `table.tsx`                                                                                                              | Ink line under the headings, which are regular weight in `text-muted-foreground`; the last row keeps its line; no padding on the outer edges | The table lines up with its title                                                                                      |
| `table.tsx`                                                                                                              | The scrolling wrapper is 4px wider on each side                                                                                              | It cut off the focus outline of links at the edge                                                                      |
| `chart.tsx`                                                                                                              | Axis labels use the class `recharts-cartesian-axis-tick-label`, the radar's use `recharts-polar-angle-axis-tick`, both with `!`              | shadcn's class name is from an older Recharts, and newer ones set a fixed grey inline, so the labels ignored the theme |
| `chart.tsx`                                                                                                              | No outline on the band behind a hovered bar                                                                                                  | Newer Recharts versions draw a fixed grey one                                                                          |
| `chart.tsx`                                                                                                              | A focus outline on the chart                                                                                                                 | It can be reached with the keyboard, but shadcn hides the outline                                                      |
| `badge.tsx`                                                                                                              | `text-xs`, a 2px corner and a 12px icon                                                                                                      | It was 10px, in a pill; every corner is the same                                                                       |
| `badge.tsx`                                                                                                              | `outline`, `destructive` and `link` changed as in `button.tsx`                                                                               | The same reasons                                                                                                       |
| `dropdown-menu.tsx`                                                                                                      | An ink line and no shadow; shortcuts in `text-xs`                                                                                            | Nothing has a shadow; 10px is too small                                                                                |
| `dialog.tsx`, `alert-dialog.tsx`, `popover.tsx`                                                                          | No shadow: a thin grey line on dialogs, an ink one on a popover; serif titles, `text-lg` in dialogs and `text-base` in a popover             | The same look as the sheet and the card                                                                                |
| `alert-dialog.tsx`                                                                                                       | A 16px gap at the edges on phones                                                                                                            | It touched both sides of the screen                                                                                    |
| `calendar.tsx`                                                                                                           | 32px days and `text-xs` weekdays                                                                                                             | The numbers are 14px now, too large for 24px days                                                                      |
| `calendar.tsx`                                                                                                           | A day is announced as "December 17", not "December 17th"                                                                                     | The name has to contain the number people see, for voice control                                                       |
| `sonner.tsx`                                                                                                             | No `next-themes`; an ink line, no shadow, `text-xs`                                                                                          | The colors follow `data-theme` already                                                                                 |
| `checkbox.tsx`, `radio-group.tsx`, `switch.tsx`, `textarea.tsx`, `input-group.tsx`, `combobox.tsx`                       | No `bg-input` fill, 2px corners, no 10px text, focus glow `ring-ring/50`                                                                     | The same as the input and the select                                                                                   |
| `checkbox.tsx`                                                                                                           | A dash when only some are ticked                                                                                                             | shadcn shows the same tick as a full one                                                                               |
| `combobox.tsx`                                                                                                           | An ink line and no shadow on the list; names on the arrow, clear and remove buttons                                                          | Nothing has a shadow; screen readers said only "button"                                                                |
| `slider.tsx`                                                                                                             | One number draws one handle, and `labels` names each handle                                                                                  | shadcn draws two, with no names                                                                                        |
| `slider.tsx`                                                                                                             | An ink handle on an `--input` line, and a focus outline that shows                                                                           | The handle was orange, the line too pale, and the outline never appeared                                               |
| `breadcrumb.tsx`, `accordion.tsx`                                                                                        | Links are ink with an underline                                                                                                              | The same as every other link                                                                                           |
| `pagination.tsx`                                                                                                         | Plain links styled with `buttonVariants`, and an orange line under the current page                                                          | They stay links for screen readers; orange marks what's current                                                        |
| `accordion.tsx`                                                                                                          | Lines between the items, not a box, and a focus outline                                                                                      | Few boxes; shadcn shows no focus                                                                                       |
| `accordion.tsx`                                                                                                          | A disabled heading is dimmed                                                                                                                 | Base UI sets `data-disabled`, and shadcn looks for `aria-disabled`                                                     |
| `avatar.tsx`                                                                                                             | Initials in `text-xs`, and 4px of overlap in a group                                                                                         | The initials were cut off                                                                                              |
| `drawer.tsx`                                                                                                             | A thin grey line, a handle that shows, and a serif title                                                                                     | The same look as the sheet                                                                                             |
| `toggle.tsx`                                                                                                             | Ink when it's on; size `sm` uses `text-xs/none`                                                                                              | The grey was too pale to tell on from off; 10px is too small                                                           |
| `button-group.tsx`                                                                                                       | `ButtonGroupText` uses `border-input`                                                                                                        | The same line as the buttons beside it                                                                                 |
| `navigation-menu.tsx`                                                                                                    | An orange line under the current page; an ink line and no shadow on the panel                                                                | Orange marks what's current; nothing has a shadow                                                                      |
| `button.tsx`                                                                                                             | Size `xs` uses `text-xs/none` and a 12px icon, not a fixed 10px                                                                              | 10px was smaller than body text; the sort button uses `xs`                                                             |
| `input.tsx`, `select.tsx`                                                                                                | No `bg-input` fill in light or dark; the select's dark hover is `bg-muted`                                                                   | Filled fields looked disabled, and `--input` is too dark for a fill                                                    |
| `field.tsx`                                                                                                              | A field in a box uses `hover:bg-muted`, not `bg-input/40`                                                                                    | `--input` is too dark for a fill                                                                                       |
| `input.tsx`, `select.tsx`, `button.tsx`                                                                                  | Focus glow `ring-ring/50`, not `/30`                                                                                                         | The orange glow was too pale to see                                                                                    |
| `input.tsx`, `textarea.tsx`, `checkbox.tsx`, `radio-group.tsx`, `switch.tsx`, `select.tsx`, `combobox.tsx`, `button.tsx` | With an error, the border is the full red in dark too, and focus adds a solid orange ring (also in `input-group.tsx`)                        | The dark border was 2.4:1, and focus didn't show                                                                       |
| `accordion.tsx`, `navigation-menu.tsx`, `toggle.tsx`, `calendar.tsx`                                                     | A solid focus line inside the glow                                                                                                           | The glow alone is about 2:1                                                                                            |
| `sonner.tsx`                                                                                                             | A solid focus ring                                                                                                                           | The same                                                                                                               |
| `button.tsx`, `badge.tsx`                                                                                                | `destructive` has the same orange focus outline as the others                                                                                | The pale red one was under 2:1                                                                                         |
| `tabs.tsx`                                                                                                               | A focus outline on the panel                                                                                                                 | Tab reaches it, but shadcn shows nothing                                                                               |
| `dropdown-menu.tsx`, `select.tsx`, `combobox.tsx`                                                                        | An ink line on the left of the highlighted item                                                                                              | The grey fill alone is about 1.1:1                                                                                     |
| `table.tsx`                                                                                                              | A `bg-marker` line on the left of a selected row                                                                                             | The tint alone is about 1.1:1                                                                                          |
| `toggle.tsx`, `tabs.tsx`, `calendar.tsx`, `switch.tsx`, `sonner.tsx`                                                     | `forced-colors:` classes and `forced-color-adjust-none` for what's on or selected                                                            | High contrast mode drops fills, and hides text on the ones it keeps                                                    |
| `progress.tsx`, `skeleton.tsx`, `calendar.tsx`                                                                           | An outline in high contrast mode, on the track, the skeleton and today                                                                       | Their grey fill disappears there                                                                                       |
| `chart.tsx`                                                                                                              | The legend and tooltip squares keep their color in high contrast mode                                                                        | They disappeared                                                                                                       |

## Notes on the setup

- shadcn's `cn` helper now comes from shadcn's own `cn` package, which replaces
  `clsx` + `tailwind-merge`. `src/lib/utils.ts` re-exports it.
- Storybook's `main.ts` and `preview.tsx` use the newer `defineMain` and
  `definePreview` format, and stories use `preview.meta()` and `meta.story()`.
- ESLint skips one React rule in `src/hooks/use-mobile.ts`, which shadcn
  ships that way.
- The sidebar order is `storySorts` in `main.ts`. Storybook 11 ignores the
  older `storySort` in `preview.tsx`.
- `.storybook/focus.ts` checks keyboard focus in every story, light and dark,
  as part of `npm test`: each control must show a mark with 3:1 contrast. axe
  doesn't check this.
- High contrast mode has its colors in `theme.css` and its lines in
  `tailwind.css`, which also turns off motion for people who ask for less. A new
  component gets both without doing anything, as long as it uses the roles.
  `.storybook/modes.ts` checks them in every story. To see high contrast mode in
  Chrome, open the developer tools, Rendering, "Emulate CSS media feature
  forced-colors".
