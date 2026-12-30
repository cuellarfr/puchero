import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, text, toggle } from "@/docs/controls"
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
    docs: {
      description: {
        component: `A box to tick: several choices from a list, or one yes or no in a form.

- Always give it a label: a \`FieldLabel\` with \`htmlFor\`, and the same \`id\` on the checkbox. Pressing the label ticks it too.
- Put a group of them in a \`FieldSet\` with a \`FieldLegend\` that asks the question.
- For a setting that takes effect right away, use a switch. To pick only one, use a radio group.
- \`indeterminate\` is for a "select all" box when only some are ticked.`,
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
  parameters: controls("label", "disabled"),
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
