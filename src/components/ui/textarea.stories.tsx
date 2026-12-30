import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, text, toggle } from "@/docs/controls"
import { Field, FieldDescription, FieldError, FieldLabel } from "./field"
import { Textarea } from "./textarea"

const meta = preview.meta({
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A text field with several lines, such as a note.

- It grows with the text. Set a limit with \`className="max-h-60"\`, and it scrolls after that.
- Always give it a label, with \`htmlFor\` and the same \`id\`. A placeholder isn't a label.
- For one line, such as a name or an address, use an input.`,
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
  args: { placeholder: "", disabled: false },
  argTypes: { placeholder: text, disabled: toggle },
  parameters: controls("placeholder", "disabled"),
  render: ({ placeholder, disabled }) => (
    <Field data-disabled={disabled}>
      <FieldLabel htmlFor="note">Note</FieldLabel>
      <Textarea
        id="note"
        aria-describedby="note-description"
        placeholder={placeholder}
        disabled={disabled}
      />
      <FieldDescription id="note-description">
        Only you can see it.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    const note = canvas.getByRole("textbox", { name: "Note" })
    const before = note.clientHeight
    await userEvent.type(
      note,
      "New post{Enter}Newsletter{Enter}Talk{Enter}Trip"
    )
    await expect(note).toHaveValue("New post\nNewsletter\nTalk\nTrip")
    // It grows with the text.
    await expect(note.clientHeight).toBeGreaterThan(before)
    // Empty it again, so the placeholder control has something to show.
    await userEvent.clear(note)
  },
})

export const WithError = meta.story({
  render: () => (
    <Field data-invalid="true">
      <FieldLabel htmlFor="note-error">Note</FieldLabel>
      <Textarea
        id="note-error"
        aria-invalid="true"
        aria-describedby="note-error-text"
      />
      <FieldError id="note-error-text">Write a note first.</FieldError>
    </Field>
  ),
})

export const Disabled = meta.story({
  render: () => (
    <Textarea disabled aria-label="Note" defaultValue="Sent the newsletter." />
  ),
})
