import { ChartColumnIcon, ChartLineIcon, TableIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, number, oneOf, toggle } from "@/docs/controls"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"

const meta = preview.meta({
  title: "Components/Toggle group",
  component: ToggleGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Toggles in a row, to pick one or several, such as how to show a chart.

- Give the group an \`aria-label\`. An item with only an icon needs one too.
- One item is on at a time. For several, use \`multiple\`. The value is always a list.
- Pressing the one that's on turns it off. If one must always be on, keep the old value when \`onValueChange\` gives an empty list.
- \`spacing={0}\` with \`variant="outline"\` joins them in one strip.
- To switch between panels, use tabs. In a form, use a radio group.`,
      },
    },
  },
})

export const Default = meta.story({
  args: {
    variant: "outline",
    size: "default",
    spacing: 0,
    orientation: "horizontal",
    disabled: false,
  },
  argTypes: {
    variant: oneOf("default", "outline"),
    size: oneOf("default", "sm", "lg"),
    spacing: number(0, 4),
    orientation: oneOf("horizontal", "vertical"),
    disabled: toggle,
  },
  parameters: controls("variant", "size", "spacing", "orientation", "disabled"),
  render: ({ variant, size, spacing, orientation, disabled }) => (
    <ToggleGroup
      aria-label="Show as"
      variant={variant}
      size={size}
      spacing={spacing}
      orientation={orientation}
      disabled={disabled}
      defaultValue={["line"]}
    >
      <ToggleGroupItem value="line" aria-label="Line chart">
        <ChartLineIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem value="bar" aria-label="Bar chart">
        <ChartColumnIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem value="table" aria-label="Table">
        <TableIcon aria-hidden="true" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    const line = canvas.getByRole("button", { name: "Line chart" })
    const bar = canvas.getByRole("button", { name: "Bar chart" })
    await userEvent.click(bar)
    await expect(bar).toHaveAttribute("aria-pressed", "true")
    await expect(line).toHaveAttribute("aria-pressed", "false")

    // The arrow keys move between them.
    await userEvent.keyboard("{ArrowLeft}")
    await expect(line).toHaveFocus()
  },
})

export const Several = meta.story({
  render: () => (
    <ToggleGroup
      aria-label="Devices"
      multiple
      defaultValue={["phone", "tablet"]}
    >
      <ToggleGroupItem value="phone">Phone</ToggleGroupItem>
      <ToggleGroupItem value="tablet">Tablet</ToggleGroupItem>
      <ToggleGroupItem value="computer">Computer</ToggleGroupItem>
    </ToggleGroup>
  ),
})
