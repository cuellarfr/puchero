import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import { Button } from "./button"
import { Spinner } from "./spinner"

const meta = preview.meta({
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a short wait after people press something, such as signing in.
- **Not for** a page or a list that's loading. A [skeleton](?path=/docs/components-skeleton--docs) shows what's coming, and keeps the page from jumping.
- **Not for** a long wait you can measure, such as an upload. Use a [progress](?path=/docs/components-progress--docs) bar.
- For something that takes less than a second, show nothing. A spinner that flashes makes it feel slower.

## How to use it

- **Put it where the result will appear,** or inside the button people pressed.
- **Size it with a \`size-*\` class.** Inside a button, the button sizes it.
- **Say what's happening** next to it if the wait lasts more than a few seconds.

## Accessibility

It has \`role="status"\` and the name "Loading". Pass an \`aria-label\` that says what's loading, such as "Signing in".
`,
    layout: "centered",
    docs: {
      description: {
        component: `A turning icon that says something is on its way.`,
      },
    },
  },
})

export const Default = meta.story({
  parameters: note(`On its own, for a small area that's waiting.`),
})

export const InButton = meta.story({
  parameters: note(
    `The button is disabled while it works, so nobody sends the form twice. The label changes to say what's happening.`
  ),
  render: () => (
    <Button disabled>
      <Spinner data-icon="inline-start" aria-label="Signing in" />
      Signing in
    </Button>
  ),
})
