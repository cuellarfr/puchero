import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import { Skeleton } from "./skeleton"

const meta = preview.meta({
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a page, a list or a chart that takes a second or more to load, when you know its shape.
- **Not for** something quicker than that. It flashes, and the page feels slower.
- **Not for** an action people started, such as saving. Use a [spinner](?path=/docs/components-spinner--docs) in the button.
- **Not for** a list with nothing in it. Use [empty](?path=/docs/components-empty--docs).

## How to use it

- **Match the size of the real content** with Tailwind classes, so the page doesn't jump when it arrives.
- **Draw the main shapes only:** a title, a few lines, a block for the chart.
- **Change the widths a little,** so it looks like text and not like a table.
- **Show what you have.** If the title is already known, write it, and use the skeleton for the rest.

## Accessibility

It says nothing to screen readers. If the wait matters, set \`aria-busy="true"\` on the area that's loading, or add a [spinner](?path=/docs/components-spinner--docs) with a name.
`,
    docs: {
      description: {
        component: `A grey placeholder in the shape of the content that's still loading.`,
      },
    },
  },
})

export const Default = meta.story({
  parameters: note(
    `A title and two lines of text. The widths differ, as they would in the real thing.`
  ),
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  ),
})
