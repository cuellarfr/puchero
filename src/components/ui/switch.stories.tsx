import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { Field, FieldContent, FieldDescription, FieldLabel } from "./field"
import { Switch } from "./switch"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a setting that takes effect the moment it changes.
- **Not for** a form with a Save button. There, nothing happens until people save, so use a [checkbox](?path=/docs/components-checkbox--docs).
- **Not for** a choice between two named things, such as "Day" and "Week". Use a [toggle group](?path=/docs/components-toggle-group--docs) or a [radio group](?path=/docs/components-radio-group--docs).

## How to use it

- **Write what happens when it's on:** "Email me a weekly report". The label doesn't change with the switch.
- **Don't add "On" and "Off" beside it.** The switch already shows it.
- **If saving fails, turn it back** and say so with an [alert](?path=/docs/components-alert--docs).
- **Use \`size="sm"\` in tight rows,** such as a table.

## Accessibility

Link the label with \`htmlFor\` and the same \`id\` on the switch. Without a visible label, use an \`aria-label\`. Space or Enter changes it, and screen readers say "on" or "off".
`,
    docs: {
      description: {
        component: `Turns one setting on or off, right away, like a light switch.`,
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
  parameters: {
    ...controls("label", "size", "disabled"),
    ...note(
      `A setting with a description, the usual way to show one. The label is on the left and the switch on the right.`
    ),
  },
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
  parameters: note(
    `Without a visible label it needs an \`aria-label\`, as here. Use this only when a table heading or a title already says what it does.`
  ),
  render: () => <Switch aria-label="Show bots" />,
})
export const Small = meta.story({
  parameters: note(`For tight rows. Shown on.`),
  render: () => <Switch size="sm" defaultChecked aria-label="Show bots" />,
})
export const Disabled = meta.story({
  parameters: note(`On, and it can't be changed. Say why nearby.`),
  render: () => <Switch disabled defaultChecked aria-label="Show bots" />,
})
