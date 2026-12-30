import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
import { Input } from "./input"

const meta = preview.meta({
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    ...controls("placeholder", "type", "disabled", "aria-invalid"),
    docs: {
      description: {
        component: `A one-line text box.

- Always give it a name. Inside a form, wrap it in a \`Field\` with a \`FieldLabel\`; on its own, add \`aria-label\`.
- Set \`type\` and \`autoComplete\` so browsers and password managers can help, for example \`type="password" autoComplete="current-password"\`.
- \`aria-invalid="true"\` turns the border red; pair it with a \`FieldError\` that says what's wrong.`,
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

export const Default = meta.story({})

export const Disabled = meta.story({ args: { disabled: true } })

export const Invalid = meta.story({
  // It has a value, so a placeholder would never show.
  parameters: controls("type", "disabled", "aria-invalid"),
  args: { "aria-invalid": true, defaultValue: "not a page" },
})
