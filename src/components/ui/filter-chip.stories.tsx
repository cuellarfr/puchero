import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, text } from "@/docs/controls"
import { Button } from "./button"
import { FilterChip } from "./filter-chip"

const meta = preview.meta({
  title: "Components/Filter chip",
  component: FilterChip,
  tags: ["autodocs"],
  args: { name: "Source", value: "Newsletter" },
  parameters: {
    docs: {
      description: {
        component: `puchero's own component: one active filter, such as "Source Newsletter". Pressing it removes the filter.

- \`name\` is what's filtered and \`value\` is what it's filtered to. Screen readers hear "Remove filter Source Newsletter".
- Remove the filter in \`onClick\`, and move focus to something that stays, such as the group, or keyboard users lose their place.
- Put the chips in a group with a name: \`role="group"\` and \`aria-label="Filters"\`.
- With two or more, add a "Clear all" button with \`variant="link"\`.`,
      },
    },
  },
})

export const Default = meta.story({
  argTypes: { name: text, value: text },
  parameters: controls("name", "value"),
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
