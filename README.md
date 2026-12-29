# puchero

Carlos Cuellar's personal design system, built from public
[shadcn/ui](https://ui.shadcn.com) (MIT). Its first user is the stats app, beat.

## Stack

- **Vite** serves and bundles the code. **React** and **TypeScript** for the components.
- **shadcn**, Mira style (`base-mira` in `components.json`), on
  [Base UI](https://base-ui.com), with Lucide icons, the Inter font and neutral colors.
- **Tailwind 4** for styles. The theme variables are in `src/index.css` for now.
- **Storybook 11** shows each component and its docs. Its Vitest addon runs each
  story as a test in a headless Chromium, with accessibility checks (axe) that
  fail the test on any violation.

## Commands

```sh
npm install                          # install everything
npm run storybook                    # Storybook at http://localhost:6006
npx vitest run --project=storybook   # run every story as a test, once
npx tsc -b                           # type check
npx shadcn@latest add <component>    # add a component from public shadcn
```

The first time you run the tests on a new computer, Playwright may need its
browser: `npx playwright install chromium`.

## Components

| Component | Source | Stories |
| --- | --- | --- |
| Button | `src/components/ui/button.tsx` | `src/components/ui/button.stories.tsx` |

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
