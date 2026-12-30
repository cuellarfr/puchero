import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Logo } from "./logo"

const meta = preview.meta({
  title: "Templates/Sign in",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    frame: 600,
    docs: {
      description: {
        component: `The page before a private app: the logo and a short form in a box.`,
      },
    },
    usage: `
## When to use it

- In front of an app that only some people can open.

## How to use it

- **Ask only for what you need.** If the app has one user, a password is enough.
- **Keep \`autoComplete\` on the fields,** so password managers can fill them.
- **If it fails,** say so in a [field error](?path=/docs/components-field--docs) and keep the email they typed.
`,
  },
})

function SignIn() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-page p-4">
      <Logo app="pilota" />
      <Card variant="box" className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>
            <h1>Sign in</h1>
          </CardTitle>
          <CardDescription>To see your own sites.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(event) => event.preventDefault()}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
                <Input
                  id="sign-in-email"
                  type="email"
                  autoComplete="username"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="sign-in-password">Password</FieldLabel>
                <Input
                  id="sign-in-password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </Field>
              <Button type="submit">Sign in</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}

export const Default = meta.story({
  render: () => <SignIn />,
})
