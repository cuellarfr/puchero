import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, number } from "@/docs/controls"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"
import { TableBar } from "./table-bar"

const meta = preview.meta({
  title: "Components/Table bar",
  component: TableBar,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a [table](?path=/docs/components-table--docs) sorted by one number, such as visits by source. People see the sizes before they read the digits.
- **Not for** several columns at once. One bar for each row is enough.
- **Not for** values below zero, or numbers with different units.
- If the shape matters more than the numbers, use a [chart](?path=/docs/components-chart--docs).

## How to use it

- **Put it inside the first \`TableCell\`,** and give that cell \`className="relative"\`.
- **Pass the row's number as \`value\`** and the largest in the table as \`max\`. The longest bar is then as wide as the first column.
- **Use the same \`max\` in every row,** or the bars can't be compared.
- **Sort by the same number** that the bars show.

## Accessibility

Screen readers skip the bar, so always show the number in the row too.
`,
    docs: {
      description: {
        component: `puchero's own component. It draws a line under a row's first cell, as long as the row's number is big.`,
      },
    },
  },
})

const SOURCES = [
  { source: "Direct", visits: 400 },
  { source: "RSS", visits: 200 },
  { source: "GitHub", visits: 100 },
  { source: "Search", visits: 0 },
]
const MAX = Math.max(...SOURCES.map((s) => s.visits))

export const Default = meta.story({
  // The controls change the first row.
  args: { value: 400, max: MAX },
  argTypes: { value: number(0, 400, 10), max: number(200, 800, 10) },
  parameters: {
    ...controls("value", "max"),
    ...note(
      `The first row sets the longest bar. The controls change its number and the \`max\`.`
    ),
  },
  render: ({ value, max }) => (
    <div className="w-80">
      <Table aria-label="Sources">
        <TableHeader>
          <TableRow>
            <TableHead>From</TableHead>
            <TableHead className="text-right">Visits</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SOURCES.map((s, i) => (i ? s : { ...s, visits: value })).map((s) => (
            <TableRow key={s.source}>
              <TableCell className="relative">
                {s.source}
                <TableBar value={s.visits} max={max} />
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {s.visits}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
  // Each bar's width agrees with its number: 400, 200, 100 and 0 of 400.
  play: async ({ canvasElement }) => {
    const bars = canvasElement.querySelectorAll<HTMLElement>(
      "[data-slot=table-bar]"
    )
    await expect([...bars].map((bar) => bar.style.width)).toEqual([
      "100%",
      "50%",
      "25%",
      "0%",
    ])
  },
})
