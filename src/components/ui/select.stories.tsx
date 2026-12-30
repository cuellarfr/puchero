import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, toggle } from "@/docs/controls"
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
    docs: {
      description: {
        component: `Picks one option from a short list.

- Pass \`items\` to \`Select\` (value → label), so the trigger shows the label, not the raw value.
- Give the trigger a name: \`aria-label\`, or a \`FieldLabel\` pointing at it.
- \`SelectTrigger size="sm"\` for toolbars.
- The list opens in a layer over the page and is keyboard-friendly: arrows to move, Enter to choose, Escape to close.`,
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
  parameters: controls("size", "disabled"),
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
