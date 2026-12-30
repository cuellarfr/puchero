import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import { Separator } from "./separator"

const meta = preview.meta({
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** two groups that are close together and would run into each other.
- **Not for** every gap. Try more space first: it separates just as well, and the page stays quiet.
- **Not for** decoration. For a line that only looks nice, a border class is enough.
- Inside a menu or a button group, use their own separators.

## How to use it

- **Use the same space on both sides,** such as \`my-2\`.
- **Set \`orientation="vertical"\` in a row,** and give the row a height, or the line has none.
- **For a line shorter than its row, add \`h-4 data-vertical:self-center\`.** Without the second part it sticks to the top, and plain \`self-center\` isn't strong enough to win.

## Accessibility

Screen readers announce it as a separator. That helps between two real groups, and it's noise anywhere else.
`,
    docs: {
      description: {
        component: `A thin line between groups of content.`,
      },
    },
  },
})

export const Horizontal = meta.story({
  parameters: note(`Between two groups in a column.`),
  render: () => (
    <div className="w-72 text-xs">
      <p>Pages</p>
      <Separator className="my-2" />
      <p>Sources</p>
    </div>
  ),
})

export const Vertical = meta.story({
  parameters: note(
    `Between short items in a row. The row is 20px high, and the lines fill it.`
  ),
  render: () => (
    <div className="flex h-5 items-center gap-3 text-xs">
      <span>Today</span>
      <Separator orientation="vertical" />
      <span>7 days</span>
      <Separator orientation="vertical" />
      <span>30 days</span>
    </div>
  ),
})
