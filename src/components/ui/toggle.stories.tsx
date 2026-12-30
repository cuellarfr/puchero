import { PinIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { Toggle } from "./toggle"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** turning a view option on and off in a toolbar, such as Pin or Compare.
- **Not for** a setting in a list, with its label beside it. Use a [switch](?path=/docs/components-switch--docs).
- **Not for** choosing one of several. Use a [toggle group](?path=/docs/components-toggle-group--docs).
- **Not for** something that happens once, such as refresh. Use a [button](?path=/docs/components-button--docs).

## How to use it

- **Keep the same label, on or off:** "Pin", never "Unpin". The ink fill already shows that it's on.
- **Use \`outline\` when it stands alone,** so it looks like something to press. Inside a toolbar, the default is enough.
- **Match the \`size\`** to the buttons beside it.

## Accessibility

Screen readers hear "Pin, pressed" when it's on, which is another reason to keep the label the same. With only an icon, it needs an \`aria-label\`.
`,
    docs: {
      description: {
        component: `A button that stays on until it's pressed again, such as Pin.`,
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
  parameters: {
    ...controls("label", "variant", "size", "disabled"),
    ...note(`An icon and a word. Press it: ink means it's on.`),
  },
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
  parameters: note(
    `With no line around it, it looks like plain text until people point at it. Use it among other buttons.`
  ),
  render: () => <Toggle>Compare</Toggle>,
})
export const Outline = meta.story({
  parameters: note(`With a line, so it's clear that it can be pressed.`),
  render: () => <Toggle variant="outline">Compare</Toggle>,
})
export const IconOnly = meta.story({
  parameters: note(
    `Shown on. Use an icon alone only when people know it, and give it an \`aria-label\`.`
  ),
  render: () => (
    <Toggle variant="outline" aria-label="Pin" defaultPressed>
      <PinIcon aria-hidden="true" />
    </Toggle>
  ),
})
export const Small = meta.story({
  parameters: note(`For toolbars and other tight places.`),
  render: () => (
    <Toggle size="sm" variant="outline">
      Compare
    </Toggle>
  ),
})
export const Disabled = meta.story({
  parameters: note(
    `Grey, and it can't be pressed. If it's never available here, leave it out.`
  ),
  render: () => (
    <Toggle variant="outline" disabled>
      Compare
    </Toggle>
  ),
})
