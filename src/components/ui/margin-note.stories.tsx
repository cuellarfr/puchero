import preview from "../../../.storybook/preview"
import { controls, text } from "@/docs/controls"
import { MarginNote } from "./margin-note"

const meta = preview.meta({
  title: "Components/Margin note",
  component: MarginNote,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `puchero's own component: a short remark beside a chart, a table or a text.

- Keep it to a sentence or two. Start with a \`<strong>\` for what it's about: it shows upright, in ink.
- It fills the space it's given. To put it beside something when there's room and below when there isn't, use a grid that measures its container: \`@container\` on the outside, and \`grid grid-cols-1 gap-4 @3xl:grid-cols-[minmax(0,1fr)_13rem]\` inside.
- Don't put anything here that people need to finish a task.`,
      },
    },
  },
})

const note = (
  <MarginNote>
    <strong>Thursday.</strong> The design systems post went out that morning and
    brought the busiest day of the week.
  </MarginNote>
)

export const Default = meta.story({
  args: {
    children:
      "The design systems post went out on Thursday and brought the busiest day of the week.",
  },
  argTypes: { children: text },
  parameters: controls("children"),
  render: ({ children }) => (
    <div className="w-52">
      <MarginNote>{children}</MarginNote>
    </div>
  ),
})

// Beside its subject when there's room, and below it when there isn't.
export const Beside = meta.story({
  render: () => (
    <div className="@container">
      <div className="grid grid-cols-1 items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_13rem] @3xl:gap-8">
        <div className="flex h-40 items-center justify-center bg-muted text-xs">
          A chart
        </div>
        {note}
      </div>
    </div>
  ),
})
