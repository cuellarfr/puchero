import preview from "../../../.storybook/preview"
import { Button } from "./button"
import { Spinner } from "./spinner"

const meta = preview.meta({
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `A turning icon for a short wait.

- It has \`role="status"\` and the name "Loading". Pass \`aria-label\` to say what's loading.
- Size it with \`size-*\` classes; inside a button, the button sizes it.`,
      },
    },
  },
})

export const Default = meta.story({})

export const InButton = meta.story({
  render: () => (
    <Button disabled>
      <Spinner data-icon="inline-start" aria-label="Signing in" />
      Signing in
    </Button>
  ),
})
