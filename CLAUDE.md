# puchero

Carlos's personal design system, built from public shadcn (MIT).

## Rules

- Start every component from public shadcn: `npx shadcn@latest add <name>`.
- Never open, search or copy files, values, names or documentation from an
  employer's project or any other design system on this computer.
- Every component has a story, a usage note and passing accessibility tests.
- Use Lucide for icons and Tailwind's own text size names.
- For a link that looks like a button, use `cn(buttonVariants(...))` on a plain
  `<a>`, never `<Button render={<a />}>`.

## Commands

```sh
npm run storybook                    # Storybook at http://localhost:6006
npx vitest run --project=storybook   # every story as a test, with a11y checks
npx tsc -b                           # type check
npm run lint                         # ESLint
```
