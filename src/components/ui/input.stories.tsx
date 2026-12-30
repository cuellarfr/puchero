import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { Input } from "./input"

const meta = preview.meta({
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** short text that only the person knows, such as a name or an email.
- **Not for** several lines. Use a [textarea](?path=/docs/components-textarea--docs).
- **Not for** a value from a known list. Use a [select](?path=/docs/components-select--docs) or a [combobox](?path=/docs/components-combobox--docs), so nobody has to guess the spelling.
- To put an icon, a word or a button inside the box, use an [input group](?path=/docs/components-input-group--docs).

## How to use it

- **Set the \`type\`,** such as \`email\` or \`search\`. Phones then show the right keyboard.
- **Set \`autoComplete\`** so browsers and password managers can fill it in.
- **Use the placeholder for an example,** such as "example.com". It's gone as soon as people type, so it can't be the label or the instructions.
- **Make the width fit the answer.** A short box tells people to expect a short value.

## Accessibility

It always needs a name: a \`FieldLabel\` in a form, or an \`aria-label\` on its own. \`aria-invalid="true"\` turns the line red. Pair it with a \`FieldError\` that says what's wrong.
`,
    ...controls("placeholder", "type", "disabled", "aria-invalid"),
    docs: {
      description: {
        component: `A one-line text box, for a name, an address or a search.`,
      },
    },
  },
  args: {
    "aria-label": "Search pages",
    placeholder: "Search pages",
    type: "text",
    disabled: false,
    "aria-invalid": false,
  },
  argTypes: {
    placeholder: text,
    type: oneOf("text", "email", "password", "number", "search", "date"),
    disabled: toggle,
    "aria-invalid": toggle,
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
  parameters: note(
    `On its own, with an \`aria-label\`. In a form, put it in a [field](?path=/docs/components-field--docs) with a visible label.`
  ),
})

export const Disabled = meta.story({
  parameters: note(
    `Grey, and people can't type in it. If they need to read or copy the value, use \`readOnly\` or plain text.`
  ),
  args: { disabled: true },
})

export const Invalid = meta.story({
  // It has a value, so a placeholder would never show.
  parameters: {
    ...controls("type", "disabled", "aria-invalid"),
    ...note(
      `A red line. Alone it only says that something is wrong, so add a message, as in [field](?path=/docs/components-field--docs).`
    ),
  },
  args: { "aria-invalid": true, defaultValue: "not a page" },
})
