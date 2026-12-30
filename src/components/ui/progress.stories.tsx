import preview from "../../../.storybook/preview"
import { controls, number, text } from "@/docs/controls"
import { Progress, ProgressLabel, ProgressValue } from "./progress"

const meta = preview.type<{ args: { label?: string } }>().meta({
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A bar that shows how far along something is, from 0 to 100.

- Give it a name: put a \`ProgressLabel\` inside, or add \`aria-label\`.
- \`ProgressValue\` prints the percentage next to the label.`,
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
  parameters: controls("value", "label"),
  render: ({ value, label }) => (
    <Progress value={value}>
      <ProgressLabel>{label}</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const WithoutText = meta.story({
  render: () => <Progress value={30} aria-label="Upload progress" />,
})
