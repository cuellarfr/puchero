import { CircleAlert, Info } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
import { Alert, AlertDescription, AlertTitle } from "./alert"

const meta = preview
  .type<{ args: { title?: string; description?: string } }>()
  .meta({
    title: "Components/Alert",
    component: Alert,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** a problem or a change that affects this page: a failed sign-in, or data that's late.
- **Not for** good news that needs no action, such as "Link copied". Use a [toast](?path=/docs/components-toast--docs), which leaves by itself.
- **Not for** an error in one field. Use the \`FieldError\` in [field](?path=/docs/components-field--docs), right under it.
- **Not for** a question. Use an [alert dialog](?path=/docs/components-alert-dialog--docs).

## How to use it

- **Say what happened in the title,** and what it means or what to do in the description.
- **Use \`variant="destructive"\` for errors only.** If everything is red, nothing is.
- **Put it near what it's about,** or at the top when it's about the whole page.
- **Show one at a time.** Several in a stack go unread.
- **Take it away** once it's no longer true.

## Accessibility

It has \`role="alert"\`, so screen readers announce it as soon as it appears. Add it only when there's something new to say. The icon goes first, with \`aria-hidden="true"\`, because the title already says what kind of message it is.
`,
      docs: {
        description: {
          component: `A message inside the page, for something people should know now.`,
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
  parameters: {
    ...controls("variant", "title", "description"),
    ...note(
      `For something good to know. A line above and below set it apart, with no box.`
    ),
  },
  render: ({ variant, title, description }) => (
    <Alert variant={variant}>
      <Info aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  ),
})

export const Destructive = meta.story({
  parameters: note(
    `For something that failed. Red lines and a red title, with the way out in ink.`
  ),
  render: () => (
    <Alert variant="destructive">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Couldn't sign in</AlertTitle>
      <AlertDescription>The password is wrong. Try again.</AlertDescription>
    </Alert>
  ),
})
