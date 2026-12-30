import { ChartColumnIcon, ChartLineIcon, TableIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, number, oneOf, toggle } from "@/docs/controls"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"

const meta = preview.meta({
  title: "Components/Toggle group",
  component: ToggleGroup,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** two to five short choices that change how something looks right away.
- **Not for** switching between panels of content. Use [tabs](?path=/docs/components-tabs--docs).
- **Not for** a question in a form. Use a [radio group](?path=/docs/components-radio-group--docs) for one answer, or a [checkbox](?path=/docs/components-checkbox--docs) for each of several.
- With more than five choices or long names, use a [select](?path=/docs/components-select--docs).

## How to use it

- **One is on at a time.** Add \`multiple\` to allow several. The value is always a list, even with one.
- **Keep one on if the page needs it.** Pressing the one that's on turns it off, so ignore the empty list in \`onValueChange\`.
- **Join them in one strip** with \`spacing={0}\` and \`variant="outline"\`, for choices that exclude each other.
- **Use all icons or all words,** not a mix.

## Accessibility

Give the group an \`aria-label\`, such as "Show as", and give each item with only an icon its own. Tab moves to the group, and the arrow keys move inside it.
`,
    docs: {
      description: {
        component: `Toggles in a row, to pick one or several, such as how to show a chart. Every choice is in view and takes one press.`,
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
  parameters: {
    ...controls("variant", "size", "spacing", "orientation", "disabled"),
    ...note(
      `One choice of three, joined in a strip. The controls change the spacing, the size and the direction.`
    ),
  },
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
  parameters: note(
    `With \`multiple\`, each one turns on and off by itself. A gap between them shows that they're separate.`
  ),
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
