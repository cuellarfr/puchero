import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, number } from "@/docs/controls"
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
    docs: {
      description: {
        component: `puchero's own component: the line under a row's first cell, drawn as a bar.

- Put it inside the first \`TableCell\`, and give that cell \`className="relative"\`.
- \`value\` is the row's number and \`max\` is the largest in the table, so the longest bar is as wide as the first column.
- Always show the number in the row too: screen readers skip the bar.`,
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
  parameters: controls("value", "max"),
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
