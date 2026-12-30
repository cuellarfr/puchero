import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, number, toggle } from "@/docs/controls"
import { Slider } from "./slider"

const meta = preview.meta({
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a value where "about here" is enough, and where people want to see where it sits between two ends.
- **Not for** an exact number. An [input](?path=/docs/components-input--docs) with \`type="number"\` is quicker and more precise.
- **Not for** a few named steps. Use a [radio group](?path=/docs/components-radio-group--docs) or a [toggle group](?path=/docs/components-toggle-group--docs).

## How to use it

- **Show the value in words** beside it, such as "30 days". The line has no numbers of its own.
- **Set \`min\`, \`max\` and \`step\`** so that every stop is a useful value. Too many stops make it hard to land on one.
- **For a range, pass a list of two numbers,** and you get two handles.
- **Wait until people let go** before slow work, such as loading data: use \`onValueCommitted\` for that, and \`onValueChange\` for the number beside it.

## Accessibility

Name each handle with \`labels\`, such as \`labels={["From", "To"]}\`. An \`aria-label\` on the slider itself doesn't reach the handles. The arrow keys move by \`step\`, and Shift with an arrow by \`largeStep\`.
`,
    docs: {
      description: {
        component: `A handle on a line, to pick a rough number or a range.`,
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

function Days({
  min = 10,
  max = 90,
  step = 10,
  disabled,
}: {
  min?: number
  max?: number
  step?: number
  disabled?: boolean
}) {
  const [days, setDays] = React.useState(30)
  return (
    <div className="grid gap-3 text-xs">
      <p className="flex justify-between">
        Keep visits for
        <span className="tabular-nums">{days} days</span>
      </p>
      <Slider
        labels={["Days to keep visits"]}
        value={days}
        onValueChange={(value) => setDays(value as number)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      />
    </div>
  )
}

export const Default = meta.story({
  args: { min: 10, max: 90, step: 10, disabled: false },
  argTypes: {
    min: number(0, 30, 5),
    max: number(40, 365, 5),
    step: number(1, 30),
    disabled: toggle,
  },
  parameters: {
    ...controls("min", "max", "step", "disabled"),
    ...note(`The number of days changes as you drag. Try the arrow keys too.`),
  },
  render: ({ min, max, step, disabled }) => (
    <Days min={min} max={max} step={step} disabled={disabled} />
  ),
  play: async ({ canvas }) => {
    // One number has one handle, and the arrow keys move it.
    const handle = canvas.getByRole("slider", { name: "Days to keep visits" })
    await userEvent.tab()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(canvas.getByText("40 days")).toBeVisible()
  },
})

export const Range = meta.story({
  parameters: note(
    `Two handles, "From" and "To". Show both values beside it in a real page.`
  ),
  render: () => <Slider labels={["From", "To"]} defaultValue={[20, 60]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("slider")).toHaveLength(2)
    await expect(canvas.getByRole("slider", { name: "To" })).toHaveValue("60")
  },
})

export const Disabled = meta.story({
  parameters: note(
    `Shows a value that can't be changed. If it never can, plain text is clearer.`
  ),
  render: () => <Slider labels={["Volume"]} defaultValue={40} disabled />,
})
