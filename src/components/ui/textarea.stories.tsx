import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, text, toggle } from "@/docs/controls"
import { Field, FieldDescription, FieldError, FieldLabel } from "./field"
import { Textarea } from "./textarea"

const meta = preview.meta({
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a sentence or more: a note, a message, a description.
- **Not for** one line, such as a name. Use an [input](?path=/docs/components-input--docs). The size of the box tells people how much to write.
- To put a button or a count under the text, use an [input group](?path=/docs/components-input-group--docs).

## How to use it

- **Let it grow.** It gets taller with the text, so people can see everything they've written.
- **Set a limit** with \`className="max-h-60"\`. After that, it scrolls.
- **If there's a maximum length, say it before people start,** in the description.

## Accessibility

Give it a \`FieldLabel\` with \`htmlFor\` and the same \`id\`, and link the description or the error with \`aria-describedby\`. Enter adds a line, so it can't send the form: add a button.
`,
    docs: {
      description: {
        component: `A text field with several lines, such as a note.`,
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
  parameters: {
    ...controls("placeholder", "disabled"),
    ...note(`Write a few lines, and it grows with them.`),
  },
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
  parameters: note(
    `A red line and a message under it. Keep what people wrote, so they can fix it.`
  ),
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
  parameters: note(
    `Grey, and people can't change it. To show a text that's never edited, use a paragraph.`
  ),
  render: () => (
    <Textarea disabled aria-label="Note" defaultValue="Sent the newsletter." />
  ),
})
