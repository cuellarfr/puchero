import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, text } from "@/docs/controls"
import { Button } from "./button"
import { FilterChip } from "./filter-chip"

const meta = preview.meta({
  title: "Components/Filter chip",
  component: FilterChip,
  tags: ["autodocs"],
  args: { name: "Source", value: "Newsletter" },
  parameters: {
    usage: `
## When to use it

- **Good for** showing which filters are on, near the results they change.
- **Not for** choosing a filter. Use a [select](?path=/docs/components-select--docs), a [combobox](?path=/docs/components-combobox--docs) or a row people can press, and show the chip once it's on.
- **Not for** a label that can't be removed. Use a [badge](?path=/docs/components-badge--docs).

## How to use it

- **Split the filter in two:** \`name\` is what's filtered, and \`value\` is what it's filtered to.
- **Remove the filter in \`onClick\`,** then move focus to something that stays, such as the group. If focus stays on a chip that's gone, keyboard users lose their place.
- **With two or more, add a "Clear all" button** with \`variant="link"\`.
- **Keep the row's height when it's empty,** so the results don't jump when the last chip goes.

## Accessibility

Screen readers hear "Remove filter Source Newsletter", so people know what pressing it does. Put the chips in an element with \`role="group"\` and \`aria-label="Filters"\`.
`,
    docs: {
      description: {
        component: `puchero's own component. It shows one active filter, such as "Source Newsletter", and pressing it removes the filter.`,
      },
    },
  },
})

export const Default = meta.story({
  argTypes: { name: text, value: text },
  parameters: {
    ...controls("name", "value"),
    ...note(`One filter. The whole chip is the button, not only the ×.`),
  },
})

const FILTERS = [
  { name: "Source", value: "Newsletter" },
  { name: "Country", value: "France" },
  { name: "Device", value: "Phone" },
]

function Filters() {
  const [filters, setFilters] = React.useState(FILTERS)
  const group = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={group}
      role="group"
      aria-label="Filters"
      tabIndex={-1}
      className="flex min-h-6 flex-wrap items-center gap-2 text-xs outline-none"
    >
      {filters.map((filter) => (
        <FilterChip
          key={filter.name}
          {...filter}
          onClick={() => {
            setFilters((list) => list.filter((f) => f !== filter))
            group.current?.focus()
          }}
        />
      ))}
      {filters.length > 1 && (
        <Button
          variant="link"
          size="sm"
          onClick={() => {
            setFilters([])
            group.current?.focus()
          }}
        >
          Clear all
        </Button>
      )}
      {filters.length === 0 && "No filters"}
    </div>
  )
}

// The way pilota uses it: the active filters in a row, under the page header.
export const Group = meta.story({
  parameters: note(
    `How pilota uses it: the active filters in a row, under the page header. Remove one to see where focus goes.`
  ),
  render: () => <Filters />,
})

// The same row, with one filter removed and then the rest.
export const Removing = meta.story({
  render: () => <Filters />,
  tags: ["!autodocs"],
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Filters" })
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove filter Country France" })
    )
    await expect(
      canvas.queryByRole("button", { name: /Country/ })
    ).not.toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: "Remove filter Device Phone" })
    ).toBeVisible()
    await expect(group).toHaveFocus()

    await userEvent.click(canvas.getByRole("button", { name: "Clear all" }))
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument()
  },
})
