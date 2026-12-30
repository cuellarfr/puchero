import preview from "../../../.storybook/preview"
import { Separator } from "./separator"

const meta = preview.meta({
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A thin line between groups of content.

- \`orientation="vertical"\` for a line between items in a row; the row needs a height.
- A vertical separator stretches to the height of its row. For a shorter one, add \`h-4 data-vertical:self-center\`: without \`self-center\` it sticks to the top, and plain \`self-center\` isn't strong enough to win.
- Screen readers announce it as a separator. If the line is only decoration, a border class is enough.`,
      },
    },
  },
})

export const Horizontal = meta.story({
  render: () => (
    <div className="w-72 text-xs">
      <p>Pages</p>
      <Separator className="my-2" />
      <p>Sources</p>
    </div>
  ),
})

export const Vertical = meta.story({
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
