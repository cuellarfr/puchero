import preview from "../../../.storybook/preview"
import { Progress, ProgressLabel, ProgressValue } from "./progress"

const meta = preview.meta({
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
  render: () => (
    <Progress value={64}>
      <ProgressLabel>Share of mobile visits</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const WithoutText = meta.story({
  render: () => <Progress value={30} aria-label="Upload progress" />,
})
