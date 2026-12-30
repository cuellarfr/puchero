import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
import { Field, FieldContent, FieldDescription, FieldLabel } from "./field"
import { Switch } from "./switch"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Turns one setting on or off, right away.

- Use it when the change takes effect at once. In a form with a Save button, use a checkbox.
- The label says what's on when it's on: "Email me a weekly report". It doesn't change with the switch.
- Link the label with \`htmlFor\` and the same \`id\` on the switch.
- \`size="sm"\` is for tight rows, such as a table.`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story({
  args: { label: "Email me a weekly report", size: "default", disabled: false },
  argTypes: { label: text, size: oneOf("default", "sm"), disabled: toggle },
  parameters: controls("label", "size", "disabled"),
  render: ({ label, size, disabled }) => (
    <Field orientation="horizontal" data-disabled={disabled}>
      <FieldContent>
        <FieldLabel htmlFor="report">{label}</FieldLabel>
        <FieldDescription id="report-description">
          Every Monday morning.
        </FieldDescription>
      </FieldContent>
      <Switch
        id="report"
        size={size}
        disabled={disabled}
        aria-describedby="report-description"
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    const control = canvas.getByRole("switch", {
      name: "Email me a weekly report",
    })
    await expect(control).not.toBeChecked()
    await userEvent.click(control)
    await expect(control).toBeChecked()
  },
})

export const Off = meta.story({
  render: () => <Switch aria-label="Show bots" />,
})
export const Small = meta.story({
  render: () => <Switch size="sm" defaultChecked aria-label="Show bots" />,
})
export const Disabled = meta.story({
  render: () => <Switch disabled defaultChecked aria-label="Show bots" />,
})
