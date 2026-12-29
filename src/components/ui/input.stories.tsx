import preview from "../../../.storybook/preview"
import { Input } from "./input"

const meta = preview.meta({
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A one-line text box.

- Always give it a name. Inside a form, wrap it in a \`Field\` with a \`FieldLabel\`; on its own, add \`aria-label\`.
- Set \`type\` and \`autoComplete\` so browsers and password managers can help, for example \`type="password" autoComplete="current-password"\`.
- \`aria-invalid="true"\` turns the border red; pair it with a \`FieldError\` that says what's wrong.`,
      },
    },
  },
  args: { "aria-label": "Search pages", placeholder: "Search pages" },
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
  args: { "aria-invalid": true, defaultValue: "not a page" },
})
