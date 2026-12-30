import preview from "../../../.storybook/preview"
import { controls, note, number, text } from "@/docs/controls"
import { Progress, ProgressLabel, ProgressValue } from "./progress"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a long wait you can measure, such as an upload or an import.
- **Good for** one share of a whole, such as visits on mobile.
- **Not for** a wait you can't measure. Use a [spinner](?path=/docs/components-spinner--docs). A bar that stops at 90% is worse than none.
- **Not for** comparing several shares. Use bars in a [chart](?path=/docs/components-chart--docs) or a [table bar](?path=/docs/components-table-bar--docs).

## How to use it

- **Say what it measures** in a \`ProgressLabel\`, and show the number with \`ProgressValue\`.
- **Only move it forward.** If you find more work halfway, slow down and don't go back.
- **When it's done, replace it** with the result. A full bar that stays makes people wait for more.

## Accessibility

It needs a name: a \`ProgressLabel\` inside, or an \`aria-label\`. Screen readers then say the name and the percentage.
`,
    docs: {
      description: {
        component: `A bar that shows how far along something is, from 0 to 100.`,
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

export const Default = meta.story({
  args: { value: 64, label: "Share of mobile visits" },
  argTypes: { value: number(0, 100), label: text },
  parameters: {
    ...controls("value", "label"),
    ...note(
      `With a label and a number, so nobody has to guess the value from the bar.`
    ),
  },
  render: ({ value, label }) => (
    <Progress value={value}>
      <ProgressLabel>{label}</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const WithoutText = meta.story({
  parameters: note(
    `Only the bar, named with an \`aria-label\`. Use it when the words are already beside it.`
  ),
  render: () => <Progress value={30} aria-label="Upload progress" />,
})
