import preview from "../../../.storybook/preview"
import { Button } from "./button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./field"
import { Input } from "./input"

const meta = preview.meta({
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Lays out one form control with its label, description and error.

- \`FieldLabel\` is a \`<label>\`: give it \`htmlFor\` and the control the same \`id\`.
- Link the description and error to the control with \`aria-describedby\`, so screen readers read them with it.
- On an error, set \`data-invalid\` on the \`Field\` and \`aria-invalid\` on the control, and show a \`FieldError\`. It has \`role="alert"\`, so it's announced.
- \`FieldGroup\` stacks several fields with even spacing.`,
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
  render: () => (
    <form onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-describedby="password-description"
          />
          <FieldDescription id="password-description">
            The password for this dashboard.
          </FieldDescription>
        </Field>
        <Button type="submit">Sign in</Button>
      </FieldGroup>
    </form>
  ),
})

export const WithError = meta.story({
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
