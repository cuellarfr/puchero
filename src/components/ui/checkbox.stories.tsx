import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, text, toggle } from "@/docs/controls"
import { Checkbox } from "./checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./field"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** choosing any number of things from a list, or agreeing to one thing before sending a form.
- **Not for** a setting that takes effect right away. Use a [switch](?path=/docs/components-switch--docs).
- **Not for** picking only one. Use a [radio group](?path=/docs/components-radio-group--docs).

## How to use it

- **Write what's true when it's ticked:** "Count visits from bots". Avoid "Don't", or people have to untangle a double negative.
- **Give every box a label:** a \`FieldLabel\` with \`htmlFor\`, and the same \`id\` on the checkbox. Pressing the label ticks it too.
- **Ask the question once** for a group, in a \`FieldLegend\` inside a \`FieldSet\`.
- **Use \`indeterminate\` for "select all"** when only some of the list is ticked.
- **Don't tick a box for people** when it agrees to something.

## Accessibility

Space ticks the box. Link a description or an error with \`aria-describedby\`, so screen readers read it with the label. On an error, set \`aria-invalid\` on the box and \`data-invalid\` on the [field](?path=/docs/components-field--docs).
`,
    docs: {
      description: {
        component: `A box to tick, for several choices from a list or one yes or no in a form.`,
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
  args: { label: "Count visits from bots", disabled: false },
  argTypes: { label: text, disabled: toggle },
  parameters: {
    ...controls("label", "disabled"),
    ...note(`One yes or no. Press the words to tick it.`),
  },
  render: ({ label, disabled }) => (
    <Field orientation="horizontal" data-disabled={disabled}>
      <Checkbox id="bots" disabled={disabled} />
      <FieldLabel htmlFor="bots">{label}</FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Count visits from bots" })
    await userEvent.click(canvas.getByText("Count visits from bots"))
    await expect(box).toBeChecked()
    await userEvent.keyboard(" ")
    await expect(box).not.toBeChecked()
  },
})

export const Group = meta.story({
  parameters: note(
    `Several under one question. The second shows \`indeterminate\`, for "only some of these", and the last is disabled.`
  ),
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Send a report for</FieldLegend>
      <FieldGroup className="gap-3">
        <Field orientation="horizontal">
          <Checkbox id="visits" defaultChecked />
          <FieldLabel htmlFor="visits">Visits</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="sources" indeterminate />
          <FieldLabel htmlFor="sources">Some sources</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled="true">
          <Checkbox id="sales" disabled />
          <FieldLabel htmlFor="sales">Sales</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
})

export const WithDescription = meta.story({
  parameters: note(
    `Add a line under the label when people need to know what will happen before they tick it.`
  ),
  render: () => (
    <Field orientation="horizontal">
      <Checkbox id="old" aria-describedby="old-description" />
      <FieldContent>
        <FieldLabel htmlFor="old">Delete old visits</FieldLabel>
        <FieldDescription id="old-description">
          Visits from more than a year ago are deleted every night.
        </FieldDescription>
      </FieldContent>
    </Field>
  ),
})

export const WithError = meta.story({
  parameters: note(
    `Shown after people try to go on without ticking it. The message says what to do.`
  ),
  render: () => (
    <Field orientation="horizontal" data-invalid="true">
      <Checkbox id="sure" aria-invalid="true" aria-describedby="sure-error" />
      <FieldContent>
        <FieldLabel htmlFor="sure">I have a copy of my visits</FieldLabel>
        <FieldError id="sure-error">Tick this to go on.</FieldError>
      </FieldContent>
    </Field>
  ),
})
