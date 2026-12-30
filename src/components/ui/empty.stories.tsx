import { ChartNoAxesColumn } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, note, text } from "@/docs/controls"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty"

const meta = preview
  .type<{ args: { title?: string; description?: string } }>()
  .meta({
    title: "Components/Empty",
    component: Empty,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** a first visit, a search with no results, or a period with no data.
- **Not for** something that's still loading. Use a [skeleton](?path=/docs/components-skeleton--docs).
- **Not for** something that failed. Use an [alert](?path=/docs/components-alert--docs), and say how to try again.

## How to use it

- **Say what's missing in the title:** "No visits yet", not "Nothing here".
- **Say what will fill it,** or how to change it, in the description.
- **Match the reason.** "No visits yet" is for a new site, and "No visits in this period" is for a filter that's too narrow.
- **Offer one way out if there is one,** such as a [button](?path=/docs/components-button--docs) to clear the filters.
- **Use the same height as the full version** when you can, so the page doesn't jump.

## Accessibility

An icon in \`EmptyMedia\` is decoration, so give it \`aria-hidden="true"\`. The title is a \`<div>\`: if this is the only thing on the page, put a heading inside it.
`,
      docs: {
        description: {
          component: `What to show when a list or a chart has nothing in it. It tells people that nothing is broken, and what to do next.`,
        },
      },
    },
  })

export const WithIcon = meta.story({
  args: {
    title: "No visits yet",
    description:
      "Visits appear here a few minutes after someone opens the site.",
  },
  argTypes: { title: text, description: text },
  parameters: {
    ...controls("title", "description"),
    ...note(`For a whole page or a large area, the first time people see it.`),
  },
  render: ({ title, description }) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartNoAxesColumn aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})

export const WithoutIcon = meta.story({
  parameters: note(
    `A quieter version, for a card or a list that's empty only for now.`
  ),
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No visits in this period</EmptyTitle>
        <EmptyDescription>Pick a longer period to see more.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})
