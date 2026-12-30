import * as React from "react"
import { expect, fn, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
import { ARIA_SORT, SortButton, type SortDirection } from "./sort-button"

const meta = preview.meta({
  title: "Components/Sort button",
  component: SortButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `puchero's own component, built from Button and three Lucide icons: a column heading that sorts.

- \`direction\` is \`"asc"\`, \`"desc"\` or \`"none"\`, and picks the icon. The sorting itself is yours.
- Set \`aria-sort={ARIA_SORT[direction]}\` on the \`TableHead\` around it. The button shows the order; \`aria-sort\` tells screen readers.
- Every other prop goes to the Button, so a tooltip can attach to it.`,
      },
    },
  },
  args: { children: "Visits", onClick: fn() },
})

export const None = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: controls("direction", "children"),
  args: { direction: "none" },
})

export const Ascending = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: controls("direction", "children"),
  args: { direction: "asc" },
})

export const Descending = meta.story({
  argTypes: { direction: oneOf("none", "asc", "desc"), children: text },
  parameters: controls("direction", "children"),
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
