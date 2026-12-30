import * as React from "react"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { expect, userEvent, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, number, oneOf, toggle } from "@/docs/controls"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

const meta = preview
  .type<{
    args: {
      months?: number
      weekStartsOn?: "monday" | "sunday"
      outsideDays?: boolean
      dropdowns?: boolean
    }
  }>()
  .meta({
    title: "Components/Calendar",
    // Typed loosely, because the props it requires are not controls.
    component: Calendar as React.ComponentType<object>,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** dates people choose by looking at them: a period in a report, or a day next week.
- **Not for** a date people know by heart, such as a birthday. Typing it in an [input](?path=/docs/components-input--docs) is faster.
- **Not for** common periods, such as "Last 7 days". Use a [select](?path=/docs/components-select--docs), and offer the calendar for the rest.

## How to use it

- **Pick a \`mode\`:** \`"single"\` for one day and \`"range"\` for a period.
- **Open it from a button** when there's no room for a month on the page. Put it in a [popover](?path=/docs/components-popover--docs) with \`className="w-auto p-0"\`, and write the chosen dates on the button.
- **Turn off days that make no sense** with \`disabled\`, such as \`{ after: new Date() }\` for past visits.
- **Set the first day of the week.** It's Sunday unless you use \`weekStartsOn={1}\` for Monday, or a \`locale\` from \`react-day-picker/locale\`.
- **Add dropdowns for far dates** with \`captionLayout="dropdown"\`, so nobody presses the arrow 40 times.

## Accessibility

The arrow keys move by day, and Page Up and Page Down by month. In a popover, give \`PopoverContent\` an \`aria-label\`, such as "Dates".
`,
      docs: {
        description: {
          component: `A month to pick a day or a range of days from, made with [React DayPicker](https://daypicker.dev).`,
        },
      },
    },
  })

const TODAY = new Date(2026, 11, 29)

function Single({
  months = 1,
  weekStartsOn = "monday",
  outsideDays = true,
  dropdowns = false,
}: {
  months?: number
  weekStartsOn?: "monday" | "sunday"
  outsideDays?: boolean
  dropdowns?: boolean
}) {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 17))
  return (
    <Calendar
      mode="single"
      today={TODAY}
      defaultMonth={TODAY}
      selected={day}
      onSelect={setDay}
      numberOfMonths={months}
      weekStartsOn={weekStartsOn === "monday" ? 1 : 0}
      showOutsideDays={outsideDays}
      captionLayout={dropdowns ? "dropdown" : "label"}
    />
  )
}

export const Default = meta.story({
  args: {
    months: 1,
    weekStartsOn: "monday",
    outsideDays: true,
    dropdowns: false,
  },
  argTypes: {
    months: number(1, 3),
    weekStartsOn: oneOf("monday", "sunday"),
    outsideDays: toggle,
    dropdowns: toggle,
  },
  parameters: {
    ...controls("months", "weekStartsOn", "outsideDays", "dropdowns"),
    ...note(
      `One day. The controls show more months, change the first day of the week, and add dropdowns for the month and year.`
    ),
  },
  render: ({ months, weekStartsOn, outsideDays, dropdowns }) => (
    <Single
      months={months}
      weekStartsOn={weekStartsOn}
      outsideDays={outsideDays}
      dropdowns={dropdowns}
    />
  ),
  play: async ({ canvas }) => {
    // The calendar redraws on a click, so find the cell again each time.
    const cell = () => canvas.getByRole("gridcell", { name: "10" })
    await userEvent.click(within(cell()).getByRole("button"))
    await expect(cell()).toHaveAttribute("aria-selected", "true")
  },
})

function Range() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 11, 7),
    to: new Date(2026, 11, 16),
  })
  return (
    <Calendar
      mode="range"
      today={TODAY}
      defaultMonth={TODAY}
      selected={range}
      onSelect={setRange}
      disabled={{ after: TODAY }}
      weekStartsOn={1}
    />
  )
}

// A period, with the days after today turned off.
export const RangeOfDays = meta.story({
  parameters: note(
    `Press the first day, then the last. The days after today are turned off, because they have no visits yet.`
  ),
  name: "Range",
  render: () => <Range />,
})

// What pilota could use for its own dates: a calendar in a popover.
export const InPopover = meta.story({
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="outline" />}>
        <CalendarIcon data-icon="inline-start" aria-hidden="true" />
        Dec 7 to 16
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Dates" className="w-auto p-0">
        <Range />
      </PopoverContent>
    </Popover>
  ),
  tags: ["!autodocs"],
})
