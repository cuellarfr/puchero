import preview from "../../../.storybook/preview"
import { controls, note, text } from "@/docs/controls"
import { MarginNote } from "./margin-note"

const meta = preview.meta({
  title: "Components/Margin note",
  component: MarginNote,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** the reason behind something people can see: why Thursday was the busiest day.
- **Not for** something people need to finish a task. Many won't read it.
- **Not for** a warning or an error. Use an [alert](?path=/docs/components-alert--docs).
- **Not for** a definition people look up once. Use a [popover](?path=/docs/components-popover--docs).

## How to use it

- **Write one or two sentences.** If it needs more, it belongs in the text.
- **Start with a \`<strong>\`** for what it's about, such as "Thursday." It shows in ink, darker than the rest.
- **Use one for each chart or section,** or the margin gets as busy as the page.
- **Let it move below when there's no room.** Use a grid that measures its container: \`@container\` on the outside, and \`grid grid-cols-1 gap-4 @3xl:grid-cols-[minmax(0,1fr)_13rem]\` inside.

## Accessibility

Screen readers read it where it is in the code, so put it right after what it's about.
`,
    docs: {
      description: {
        component: `puchero's own component. It's a short remark beside a chart, a table or a text, like a note in the margin of a book.`,
      },
    },
  },
})

const thursday = (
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
  parameters: {
    ...controls("children"),
    ...note(
      `It fills the space it's given, so set the width around it. About 13rem reads well.`
    ),
  },
  render: ({ children }) => (
    <div className="w-52">
      <MarginNote>{children}</MarginNote>
    </div>
  ),
})

// Beside its subject when there's room, and below it when there isn't.
export const Beside = meta.story({
  parameters: note(
    `Beside its subject when there's room, and below it when there isn't. Make the window narrower to see it move.`
  ),
  render: () => (
    <div className="@container">
      <div className="grid grid-cols-1 items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_13rem] @3xl:gap-8">
        <div className="flex h-40 items-center justify-center bg-muted text-xs">
          A chart
        </div>
        {thursday}
      </div>
    </div>
  ),
})
