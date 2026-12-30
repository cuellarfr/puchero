import { PinIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
import { Toggle } from "./toggle"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A button that stays on until it's pressed again, such as Pin.

- It's ink when it's on. Screen readers hear "pressed".
- The label stays the same, on or off: "Pin", never "Unpin".
- With only an icon, it needs an \`aria-label\`.
- For a setting with a label beside it, use a switch. For several that belong together, use a toggle group.`,
      },
    },
  },
})

export const Default = meta.story({
  args: {
    label: "Pin",
    variant: "default",
    size: "default",
    disabled: false,
  },
  argTypes: {
    label: text,
    variant: oneOf("default", "outline"),
    size: oneOf("default", "sm", "lg"),
    disabled: toggle,
  },
  parameters: controls("label", "variant", "size", "disabled"),
  render: ({ label, variant, size, disabled }) => (
    <Toggle variant={variant} size={size} disabled={disabled}>
      <PinIcon data-icon="inline-start" aria-hidden="true" />
      {label}
    </Toggle>
  ),
  play: async ({ canvas }) => {
    const pin = canvas.getByRole("button", { name: "Pin" })
    await expect(pin).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(pin)
    await expect(pin).toHaveAttribute("aria-pressed", "true")
  },
})

export const Off = meta.story({
  render: () => <Toggle>Compare</Toggle>,
})
export const Outline = meta.story({
  render: () => <Toggle variant="outline">Compare</Toggle>,
})
export const IconOnly = meta.story({
  render: () => (
    <Toggle variant="outline" aria-label="Pin" defaultPressed>
      <PinIcon aria-hidden="true" />
    </Toggle>
  ),
})
export const Small = meta.story({
  render: () => (
    <Toggle size="sm" variant="outline">
      Compare
    </Toggle>
  ),
})
export const Disabled = meta.story({
  render: () => (
    <Toggle variant="outline" disabled>
      Compare
    </Toggle>
  ),
})
