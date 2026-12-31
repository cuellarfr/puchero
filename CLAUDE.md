# puchero

Carlos's personal design system, built from public shadcn (MIT). README.md is
for people who use it, and MAINTAINING.md says how it's built and released.

## Rules

- Start every component from public shadcn: `npx shadcn@latest add <name>`.
- Files installed from shadcn (`src/components/ui/*.tsx`, `src/hooks/`) may be
  edited when the theme can't do it. Mark each edit with a `// puchero:`
  comment that says why, and list it under "Changes to shadcn files" in
  MAINTAINING.md. To update one from shadcn, use `npx shadcn@latest add <name> --diff`
  and carry the changes over by hand; never `--overwrite`, which would undo
  the edits. `sort-button.tsx`, `table-bar.tsx`,
  `stat-strip.tsx`, `margin-note.tsx`, `filter-chip.tsx`, `detail-list.tsx` and
  `status-dot.tsx` are puchero's own.
- Test every story in light and dark. Mark a stock-color failure
  `a11y: { test: "todo" }` with a comment, to fix in the theme.
- Never open, search or copy files, values, names or documentation from an
  employer's project or any other design system on this computer.
- Every component has a story, a usage note and passing accessibility tests.
- After adding a component, add it to the README's table and to `UI` in `scripts/registry.mjs` and run
  `npm run registry`. Never edit `registry.json` by hand.
- After changing `theme.css`, run `npm run design`. If a change alters the look or
  a rule, update the text of `DESIGN.md` too.
- Describe each change with `npx changeset`. Release with `npm run release` and
  the steps in MAINTAINING.md.
- Commit, push and release only when Carlos asks. Pushing `main` updates
  puchero.cuellar.fr.
- Whole pages go in `src/templates/`, with a story each. They aren't in the
  registry.
- Use Lucide for icons and Tailwind's own text size names.
- Every value lives in `src/styles/theme.css`, as plain CSS with no Tailwind
  syntax and no `prefers-color-scheme` rule. `src/styles/tailwind.css` maps
  each variable to Tailwind; add a line there for every new variable.
- Orange (`--marker`) marks what's current and nothing else. Links are ink
  with an underline.
- Newsreader bold (`font-heading font-bold`) is for titles. Everything else is
  IBM Plex Sans, and so are numbers, notes and the top bar's page title
  (`text-base font-semibold`). Lilex (`font-mono`) is only for code, never for
  numbers.
- An app's logo is its mark in a 32px ink circle and its name in lowercase
  Newsreader (`font-heading text-lg font-extrabold`), the only text that heavy.
  Use `Logo` from `src/templates/logo.tsx`; the Brand page explains it.
- Colors: use a role first (`primary`, `success`, `blue-subtle`), and a palette
  step (`blue-600`) only when no role fits. Palette steps don't change in dark.
- No shadows, and no box around a section unless it needs one
  (`<Card variant="box">`).
- Docs samples read the live variables (`src/docs/blocks.tsx`); never type a
  value into a docs page.
- For a link that looks like a button, use `cn(buttonVariants(...))` on a plain
  `<a>`, never `<Button render={<a />}>`.

## Commands

```sh
npm run storybook                    # Storybook at http://localhost:6006
npm test                             # registry and DESIGN.md checks, then every story, light and dark, with a11y
npm run registry                     # rewrite registry.json
npm run design                       # rewrite DESIGN.md's values
npm run icons                        # refresh the icon search words, after updating lucide-react
npm run favicons                     # redraw the PNG icons, after changing public/favicon.svg
npx tsc -b                           # type check
npm run lint                         # ESLint
```
