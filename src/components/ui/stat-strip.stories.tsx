import preview from "../../../.storybook/preview"
import { controls, note, text } from "@/docs/controls"
import { Stat, StatStrip } from "./stat-strip"

const meta = preview
  .type<{ args: { label?: string; value?: string; comparison?: string } }>()
  .meta({
    title: "Components/Stat strip",
    component: StatStrip,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** the two or four numbers people check first, at the top of a page.
- **Not for** a long list of numbers. Use a [table](?path=/docs/components-table--docs).
- **Not for** facts about one item, such as its device or source. Use a [detail list](?path=/docs/components-detail-list--docs).
- To show how a number changed over time, use a [chart](?path=/docs/components-chart--docs).

## How to use it

- **Use two or four.** The strip has four columns when it's wide and two when it's narrow, so other counts leave a gap.
- **Put the most important first.** People read from the left and may stop there.
- **Write the \`value\` ready to read:** "1,284", "38%" or "1.8", with no more digits than people need.
- **Add a \`comparison\` that means something,** such as "1,141 the week before". A number alone doesn't say if it's good.

## Accessibility

It's a \`<dl>\`, so screen readers read each number with its label. Put only \`Stat\` inside.
`,
      docs: {
        description: {
          component: `puchero's own component. It shows the key numbers of a page in one strip, in place of a row of cards.`,
        },
      },
    },
  })

const more = (
  <>
    <Stat label="Visitors" value="884" comparison="802 the week before" />
    <Stat label="Pages per visit" value="1.8" comparison="The same as before" />
    <Stat label="On mobile" value="38%" comparison="35% the week before" />
  </>
)

const stats = (
  <>
    <Stat label="Visits" value="1,284" comparison="1,141 the week before" />
    {more}
  </>
)

// The controls change the first number.
export const Default = meta.story({
  args: {
    label: "Visits",
    value: "1,284",
    comparison: "1,141 the week before",
  },
  argTypes: { label: text, value: text, comparison: text },
  parameters: {
    ...controls("label", "value", "comparison"),
    ...note(
      `Four numbers, each with the one before it. The controls change the first.`
    ),
  },
  render: ({ label, value, comparison }) => (
    <StatStrip>
      <Stat label={label} value={value} comparison={comparison} />
      {more}
    </StatStrip>
  ),
})

// The same strip in a narrow space: two columns.
export const Narrow = meta.story({
  parameters: note(
    `In a narrow space it has two columns. It measures itself, not the window, so it also works in a small part of a wide page.`
  ),
  render: () => (
    <div className="w-80">
      <StatStrip>{stats}</StatStrip>
    </div>
  ),
})
