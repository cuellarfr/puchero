import preview from "../../../.storybook/preview"
import { controls, text } from "@/docs/controls"
import { Stat, StatStrip } from "./stat-strip"

const meta = preview
  .type<{ args: { label?: string; value?: string; comparison?: string } }>()
  .meta({
    title: "Components/Stat strip",
    component: StatStrip,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `puchero's own component: the key numbers of a page in one strip, in place of a row of cards.

- Each \`Stat\` has a \`label\`, a \`value\` and, if you want, a short \`comparison\`, such as "1,141 the week before".
- Use two or four. The strip has four columns when it's wide and two when it's narrow, measured on the strip itself.
- It's a \`<dl>\`, so put only \`Stat\` inside.`,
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
  parameters: controls("label", "value", "comparison"),
  render: ({ label, value, comparison }) => (
    <StatStrip>
      <Stat label={label} value={value} comparison={comparison} />
      {more}
    </StatStrip>
  ),
})

// The same strip in a narrow space: two columns.
export const Narrow = meta.story({
  render: () => (
    <div className="w-80">
      <StatStrip>{stats}</StatStrip>
    </div>
  ),
})
