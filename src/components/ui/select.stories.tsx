import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, toggle } from "@/docs/controls"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"

const meta = preview.type<{ args: { size?: "default" | "sm" } }>().meta({
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** about five to ten options, when only the chosen one has to stay in view, such as a period.
- **Not for** two to five options worth comparing. A [radio group](?path=/docs/components-radio-group--docs) shows them all at once.
- **Not for** a long list. A [combobox](?path=/docs/components-combobox--docs) lets people search.
- **Not for** actions, such as export. Use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).

## How to use it

- **Pass \`items\` to \`Select\`,** with each value and its label. The closed box then shows "Last 7 days", not "7d".
- **Start with a sensible choice** through \`defaultValue\`, so most people don't have to open it.
- **Put the options in an order people can guess:** shortest to longest, most used first, or by name.
- **Use \`size="sm"\` in toolbars,** and set a width such as \`w-40\`, so the box doesn't change size with each choice.

## Accessibility

Give \`SelectTrigger\` a name: an \`aria-label\`, or a \`FieldLabel\` that points at it. The arrow keys move, Enter picks and Escape closes the list.
`,
    docs: {
      description: {
        component: `Picks one option from a short list. It takes one line, however many options it has.`,
      },
    },
  },
})

const PERIODS = {
  today: "Today",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "12m": "Last 12 months",
}

const SITES = {
  blog: "cuellar.fr",
  fideo: "Fideo",
}

// The way pilota uses it: the period picker, with an interaction test.
export const Period = meta.story({
  args: { size: "default", disabled: false },
  argTypes: { size: oneOf("default", "sm"), disabled: toggle },
  parameters: {
    ...controls("size", "disabled"),
    ...note(
      `How pilota uses it: the period for every number on the page. The change shows right away, with no button to press.`
    ),
  },
  render: ({ size, disabled }) => (
    <Select items={PERIODS} defaultValue="7d" disabled={disabled}>
      <SelectTrigger aria-label="Period" size={size} className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(PERIODS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("combobox", { name: "Period" })
    await expect(trigger).toHaveTextContent("Last 7 days")

    // Open the list and pick another period.
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const option = await body.findByRole("option", { name: "Last 30 days" })
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Last 30 days"))
    // Wait until the list is gone, so the accessibility check doesn't run while
    // it's closing.
    await waitFor(() =>
      expect(body.queryByRole("listbox")).not.toBeInTheDocument()
    )
  },
})

export const Site = meta.story({
  parameters: note(`The small size, for a page header.`),
  render: () => (
    <Select items={SITES} defaultValue="blog">
      <SelectTrigger aria-label="Site" size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(SITES).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
})

// Open, so the list itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => (
    <Select items={PERIODS} defaultValue="7d" defaultOpen>
      <SelectTrigger aria-label="Period" className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(PERIODS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  // Tested and listed in the sidebar, but kept off the docs page, where it
  // would open over the page.
  tags: ["!autodocs"],
})
