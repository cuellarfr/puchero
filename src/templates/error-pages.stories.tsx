import preview from "../../.storybook/preview"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "cn"
import { note } from "../docs/controls"
import { Logo } from "./logo"
import { SiteHeader } from "./site-header"

const meta = preview.meta({
  title: "Templates/Error pages",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    frame: 520,
    docs: {
      description: {
        component: `What people see when a page doesn't exist, or when it can't load.`,
      },
    },
    usage: `
## When to use it

- For a whole page that can't be shown.
- If only one part fails, keep the page and put an [alert](?path=/docs/components-alert--docs) there.
- If nothing failed and there's just nothing to show yet, use [empty](?path=/docs/components-empty--docs).

## How to use it

- **Say what happened in plain words.** The number can stay, but small.
- **Give one way out,** such as the home page or trying again.
- **Don't blame the reader,** and don't show the technical error.
- **Send the real status code** from the server, 404 or 500, so search engines skip the page.
- **Keep the 500 page simple.** It has to work when the rest doesn't, so it has no menu and loads no data.
`,
  },
})

export const NotFound = meta.story({
  name: "Page not found",
  parameters: note(
    "The address is wrong or the page is gone. The site's menu stays, so people can carry on from there."
  ),
  render: () => (
    <div className="min-h-svh">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-4 pt-8 pb-16 md:px-7 md:pt-14">
        <p className="text-sm text-muted-foreground">Error 404</p>
        <h1 className="font-heading text-4xl font-bold text-balance">
          This page isn't here
        </h1>
        <p className="max-w-prose text-base text-muted-foreground">
          It may have moved, or the address may have a typo.
        </p>
        <a href="#" className={cn(buttonVariants(), "mt-2")}>
          Go to the home page
        </a>
      </main>
    </div>
  ),
})

export const SomethingWentWrong = meta.story({
  name: "Something went wrong",
  parameters: note(
    "The app failed. It says so, and offers to load the page again."
  ),
  render: () => (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
      <Logo app="pilota" />
      <p className="mt-4 text-sm text-muted-foreground">Error 500</p>
      <h1 className="font-heading text-4xl font-bold text-balance">
        Something went wrong
      </h1>
      <p className="max-w-prose text-base text-muted-foreground">
        The page couldn't load. Try again in a minute.
      </p>
      <Button className="mt-2" onClick={() => location.reload()}>
        Try again
      </Button>
    </main>
  ),
})
