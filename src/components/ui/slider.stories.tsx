import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, number, toggle } from "@/docs/controls"
import { Slider } from "./slider"

const meta = preview.meta({
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A handle on a line, to pick a rough number or a range.

- Name each handle with \`labels\`, such as \`labels={["Volume"]}\` or \`labels={["From", "To"]}\`. An \`aria-label\` on the slider itself doesn't reach the handle.
- One number is one handle, and a list of two numbers is a range.
- Show the value in words next to it, because the line has no numbers.
- For an exact number, use an input: a slider is hard to set to one value.
- The arrow keys move it by \`step\`, and Shift with an arrow by \`largeStep\`.`,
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
  parameters: controls("min", "max", "step", "disabled"),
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
  render: () => <Slider labels={["From", "To"]} defaultValue={[20, 60]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("slider")).toHaveLength(2)
    await expect(canvas.getByRole("slider", { name: "To" })).toHaveValue("60")
  },
})

export const Disabled = meta.story({
  render: () => <Slider labels={["Volume"]} defaultValue={40} disabled />,
})
