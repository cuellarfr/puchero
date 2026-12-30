import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { Button } from "./button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./field"
import { Input } from "./input"

const meta = preview
  .type<{
    args: { label?: string; description?: string; disabled?: boolean }
  }>()
  .meta({
    title: "Components/Field",
    component: Field,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** every control in a form: an [input](?path=/docs/components-input--docs), a [select](?path=/docs/components-select--docs), a [checkbox](?path=/docs/components-checkbox--docs) and the rest.
- **Not for** a control in a toolbar with no visible label, such as search. Use the control alone, with an \`aria-label\`.

## How to use it

- **Put the label above the field,** which is the default. Use \`orientation="horizontal"\` for a checkbox or a switch.
- **Use the description for what people need before they type,** such as a format. If the label says it all, leave it out.
- **Write errors that help:** say what's wrong and how to fix it. "The password is wrong. Try again.", not "Invalid input".
- **Show an error after people finish,** not while they're still typing.
- **Stack several in a \`FieldGroup\`,** and put related choices in a \`FieldSet\` with a \`FieldLegend\`.

## Accessibility

\`FieldLabel\` is a \`<label>\`: give it \`htmlFor\`, and give the control the same \`id\`. Link the description and the error with \`aria-describedby\`. On an error, set \`data-invalid\` on the \`Field\` and \`aria-invalid\` on the control. \`FieldError\` has \`role="alert"\`, so it's announced when it appears.
`,
      docs: {
        description: {
          component: `Lays out one form control with its label, description and error, and keeps the spacing the same in every form.`,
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

// The way pilota uses it: the sign-in password field.
export const Password = meta.story({
  args: {
    label: "Password",
    description: "The password for this dashboard.",
    orientation: "vertical",
    disabled: false,
  },
  argTypes: {
    label: text,
    description: text,
    orientation: oneOf("vertical", "horizontal"),
    disabled: toggle,
  },
  parameters: {
    ...controls("label", "description", "orientation", "disabled"),
    ...note(
      `How pilota uses it: the sign-in form. \`autoComplete="current-password"\` lets password managers fill it in.`
    ),
  },
  render: ({ label, description, orientation, disabled }) => (
    <form onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <Field orientation={orientation} data-disabled={disabled}>
          <FieldLabel htmlFor="password">{label}</FieldLabel>
          <Input
            id="password"
            type="password"
            disabled={disabled}
            autoComplete="current-password"
            aria-describedby="password-description"
          />
          <FieldDescription id="password-description">
            {description}
          </FieldDescription>
        </Field>
        <Button type="submit">Sign in</Button>
      </FieldGroup>
    </form>
  ),
})

export const WithError = meta.story({
  parameters: note(
    `The label, the line and the message turn red. The message says what to do next, so red isn't the only sign.`
  ),
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="password-error">Password</FieldLabel>
      <Input
        id="password-error"
        type="password"
        autoComplete="current-password"
        defaultValue="wrong"
        aria-invalid
        aria-describedby="password-error-message"
      />
      <FieldError id="password-error-message">
        The password is wrong. Try again.
      </FieldError>
    </Field>
  ),
})
