# puchero

Carlos Cuellar's personal design system, built from public
[shadcn/ui](https://ui.shadcn.com) (MIT). Its first user is the stats app, beat.

## Stack

- **Vite** serves and bundles the code. **React** and **TypeScript** for the components.
- **shadcn**, Mira style (`base-mira` in `components.json`), on
  [Base UI](https://base-ui.com), with Lucide icons, the Inter font and shadcn's stone colors.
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

The greys are shadcn's "stone" theme. Links, red, green and the five chart
colors are steps from Tailwind's palette; `theme.css` names each one and says
what it was checked for. Type sizes, the 0.625rem corner and the 0.25rem
spacing unit are Tailwind's and shadcn's defaults.

## Docs

Storybook has an Introduction and pages for Color, Type, Spacing and corners,
and Icons (`src/docs/*.mdx`). Their samples use the live variables and read
their values from the page, so they follow `theme.css`. The toolbar switch sets
`data-theme` on stories and docs pages alike.

## Commands

```sh
npm install                          # install everything
npm run storybook                    # Storybook at http://localhost:6006
npm test                             # every story as a test, in light and dark
npx vitest run --project=storybook   # light only (storybook-dark for dark)
npx tsc -b                           # type check
npx shadcn@latest add <component>    # add a component from public shadcn
```

The first time you run the tests on a new computer, Playwright may need its
browser: `npx playwright install chromium`.

Right after `npx shadcn add` brings in a new dependency, the first test run can
fail with "Vitest failed to find the runner" and no tests run: Vite re-bundles
the new dependency mid-run. Run the tests again.

## Components

Each component is `src/components/ui/<name>.tsx`, installed from public shadcn,
with its stories in `<name>.stories.tsx`. Its usage note is at the top of its
docs page in Storybook.

| Round | Components |
| --- | --- |
| Step 1 | Button |
| Step 3, round 1 | Card, Skeleton, Spinner, Empty, Progress, Alert, Separator, Tabs, Tooltip |
| Step 3, round 2 | Input, Label, Field, Select, Sheet |
| Step 3, round 3 | Table, Chart, Sidebar (with `src/hooks/use-mobile.ts`), and puchero's own Sort button |

Every story is tested twice, in light and dark, with the accessibility checks.
No story is marked `a11y: { test: "todo" }`. If one ever is, its comment says
which color fails and why.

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
- ESLint skips one React rule in `src/hooks/use-mobile.ts`, which comes from
  shadcn and isn't edited here.
- The sidebar order is `storySorts` in `main.ts`. Storybook 11 ignores the
  older `storySort` in `preview.tsx`.
