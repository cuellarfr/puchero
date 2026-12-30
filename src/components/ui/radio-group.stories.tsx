import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, toggle } from "@/docs/controls"
import { Field, FieldLabel, FieldLegend, FieldSet } from "./field"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const meta = preview.meta({
  title: "Components/Radio group",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** two to five choices that people should compare before they pick.
- **Not for** a longer list. Use a [select](?path=/docs/components-select--docs), or a [combobox](?path=/docs/components-combobox--docs) if people need to search.
- **Not for** a yes or no. Use one [checkbox](?path=/docs/components-checkbox--docs) in a form, or a [switch](?path=/docs/components-switch--docs) for a setting.
- To change a view in a toolbar, a [toggle group](?path=/docs/components-toggle-group--docs) takes less room.

## How to use it

- **Ask the question in a \`FieldLegend\`,** inside a \`FieldSet\`.
- **Start with the most common choice picked,** with \`defaultValue\`. Leave it empty only when the choice matters too much to guess for people.
- **Make the choices exclude each other,** and add "None" or "Other" if that's a real answer. A radio can't be unpicked.
- **Stack them in a column.** They're quicker to compare than in a row.

## Accessibility

Give the legend an \`id\`, and point the group at it with \`aria-labelledby\`. Each \`RadioGroupItem\` needs a \`FieldLabel\` with a matching \`htmlFor\`. Tab moves to the group, and the arrow keys pick.
`,
    docs: {
      description: {
        component: `A few choices, all in view, to pick one from.`,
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
  parameters: {
    ...controls("disabled"),
    ...note(`One question with two answers. Use the arrow keys to change it.`),
  },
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

export const Disabled = meta.story({
  parameters: note(
    `The whole group is off. Say why nearby, because grey alone doesn't.`
  ),
  render: () => <Weeks disabled />,
})
