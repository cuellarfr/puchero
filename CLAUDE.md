# puchero

Carlos's personal design system, built from public shadcn (MIT).

## Rules

- Start every component from public shadcn: `npx shadcn@latest add <name>`.
- Keep installed shadcn files (`src/components/ui/*.tsx`, `src/hooks/`) as
  shadcn ships them; Prettier skips them. Change behaviour in stories or with
  props. `sort-button.tsx` is puchero's own.
- Test every story in light and dark. Mark a stock-color failure
  `a11y: { test: "todo" }` with a comment, to fix in the theme.
- Never open, search or copy files, values, names or documentation from an
  employer's project or any other design system on this computer.
- Every component has a story, a usage note and passing accessibility tests.
- After adding a component, add it to `UI` in `scripts/registry.mjs` and run
  `npm run registry`. Never edit `registry.json` by hand.
- Describe each change with `npx changeset`. Release with `npm run release`.
- Use Lucide for icons and Tailwind's own text size names.
- Every value lives in `src/styles/theme.css`, as plain CSS with no Tailwind
  syntax and no `prefers-color-scheme` rule. `src/styles/tailwind.css` maps
  each variable to Tailwind; add a line there for every new variable.
- Docs samples read the live variables (`src/docs/blocks.tsx`); never type a
  value into a docs page.
- For a link that looks like a button, use `cn(buttonVariants(...))` on a plain
  `<a>`, never `<Button render={<a />}>`.

## Commands

```sh
npm run storybook                    # Storybook at http://localhost:6006
npm test                             # registry check, then every story, light and dark, with a11y
npm run registry                     # rewrite registry.json
npx tsc -b                           # type check
npm run lint                         # ESLint
```
