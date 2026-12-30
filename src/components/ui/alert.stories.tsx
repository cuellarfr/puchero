import { CircleAlert, Info } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
import { Alert, AlertDescription, AlertTitle } from "./alert"

const meta = preview
  .type<{ args: { title?: string; description?: string } }>()
  .meta({
    title: "Components/Alert",
    component: Alert,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `A message inside the page, for something the reader should know now.

- \`variant="destructive"\` for errors, such as a failed sign-in.
- An icon is optional: put it first, with \`aria-hidden="true"\`.
- Alert has \`role="alert"\`, so screen readers announce it when it appears. Show it only when there's something new to say.`,
        },
      },
    },
    decorators: [
      (Story) => (
        <div className="w-96">
          <Story />
        </div>
      ),
    ],
  })

export const Default = meta.story({
  args: {
    variant: "default",
    title: "Data is delayed",
    description: "Visits from the last hour may take a few minutes to appear.",
  },
  argTypes: {
    variant: oneOf("default", "destructive"),
    title: text,
    description: text,
  },
  parameters: controls("variant", "title", "description"),
  render: ({ variant, title, description }) => (
    <Alert variant={variant}>
      <Info aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  ),
})

export const Destructive = meta.story({
  render: () => (
    <Alert variant="destructive">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Couldn't sign in</AlertTitle>
      <AlertDescription>The password is wrong. Try again.</AlertDescription>
    </Alert>
  ),
})
