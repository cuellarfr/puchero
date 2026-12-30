import * as React from "react"
import { expect, fn, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
import { ARIA_SORT, SortButton, type SortDirection } from "./sort-button"

const meta = preview.meta({
  title: "Components/Sort button",
  component: SortButton,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** the columns people compare, such as visits or dates.
- **Not for** every column. If nobody needs a table sorted by device, leave that heading as text.
- **Not for** a list without headings. Use a [select](?path=/docs/components-select--docs) with names such as "Newest first".

## How to use it

- **Give it a \`direction\`:** \`"asc"\`, \`"desc"\` or \`"none"\`. It picks the icon, and the sorting itself is yours.
- **Sort one column at a time.** When one is sorted, set the others to \`"none"\`.
- **Start with the order people expect.** For numbers and dates that's usually \`"desc"\`, with the biggest or newest first.
- **Add a tooltip or other props** directly: everything else goes to the [button](?path=/docs/components-button--docs) inside.

## Accessibility

The icon only shows the order. To say it to screen readers, set \`aria-sort={ARIA_SORT[direction]}\` on the \`TableHead\` around the button.
`,
    layout: "centered",
    docs: {
      description: {
        component: `puchero's own component. It's a column heading that sorts the table, with an arrow that shows the current order.`,
      },
    },
  },
  args: { children: "Visits", onClick: fn() },
})

export const None = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: {
    ...controls("direction", "children"),
    ...note(`Not sorted yet. The arrows show that it can be.`),
  },
  args: { direction: "none" },
})

export const Ascending = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: {
    ...controls("direction", "children"),
    ...note(`Smallest first, or A to Z.`),
  },
  args: { direction: "asc" },
})

export const Descending = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: {
    ...controls("direction", "children"),
    ...note(`Biggest first, or newest first for dates.`),
  },
  args: { direction: "desc" },
})

function Cycling() {
  const [direction, setDirection] = React.useState<SortDirection>("none")
  const next = { none: "desc", desc: "asc", asc: "none" } as const
  return (
    <table>
      <thead>
        <tr>
          <th aria-sort={ARIA_SORT[direction]}>
            <SortButton
              direction={direction}
              onClick={() => setDirection(next[direction])}
            >
              Visits
            </SortButton>
          </th>
        </tr>
      </thead>
    </table>
  )
}

// Each click moves to the next order, and aria-sort follows.
export const Cycle = meta.story({
  parameters: note(
    `Press it to go through the three orders: descending, ascending and none. \`aria-sort\` on the heading changes with it.`
  ),
  render: () => <Cycling />,
  play: async ({ canvas }) => {
    const head = canvas.getByRole("columnheader")
    const button = canvas.getByRole("button", { name: "Visits" })
    await expect(head).toHaveAttribute("aria-sort", "none")
    await userEvent.click(button)
    await expect(head).toHaveAttribute("aria-sort", "descending")
    await userEvent.click(button)
    await expect(head).toHaveAttribute("aria-sort", "ascending")
    await userEvent.click(button)
    await expect(head).toHaveAttribute("aria-sort", "none")
  },
})
