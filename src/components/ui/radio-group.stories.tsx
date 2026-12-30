import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, toggle } from "@/docs/controls"
import { Field, FieldLabel, FieldLegend, FieldSet } from "./field"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const meta = preview.meta({
  title: "Components/Radio group",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A few choices, all in view, to pick one from.

- Use it for two to five choices. For more, use a select, or a combobox if people need to search.
- Ask the question in a \`FieldLegend\`, and give the group its \`id\` with \`aria-labelledby\`.
- Each choice needs a label: a \`FieldLabel\` with \`htmlFor\`, and the same \`id\` on the \`RadioGroupItem\`.
- Start with the most common choice picked, with \`defaultValue\`.
- Tab moves to the group, and the arrow keys pick.`,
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

function Weeks({ disabled }: { disabled?: boolean }) {
  return (
    <FieldSet>
      <FieldLegend variant="label" id="week-start">
        Weeks start on
      </FieldLegend>
      <RadioGroup
        defaultValue="monday"
        aria-labelledby="week-start"
        disabled={disabled}
      >
        <Field orientation="horizontal" data-disabled={disabled}>
          <RadioGroupItem value="monday" id="monday" />
          <FieldLabel htmlFor="monday">Monday</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled={disabled}>
          <RadioGroupItem value="sunday" id="sunday" />
          <FieldLabel htmlFor="sunday">Sunday</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}

export const Default = meta.story({
  args: { disabled: false },
  argTypes: { disabled: toggle },
  parameters: controls("disabled"),
  render: ({ disabled }) => <Weeks disabled={disabled} />,
  play: async ({ canvas }) => {
    const monday = canvas.getByRole("radio", { name: "Monday" })
    const sunday = canvas.getByRole("radio", { name: "Sunday" })
    await userEvent.click(canvas.getByText("Sunday"))
    await expect(sunday).toBeChecked()
    await expect(monday).not.toBeChecked()
    await userEvent.keyboard("{ArrowUp}")
    await expect(monday).toBeChecked()
  },
})

export const Disabled = meta.story({ render: () => <Weeks disabled /> })
