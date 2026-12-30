import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import { Button } from "./button"
import { ARIA_SORT, SortButton, type SortDirection } from "./sort-button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"

const meta = preview.meta({
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** several things with the same facts, when people compare them or look one up.
- **Not for** one thing. Use a [detail list](?path=/docs/components-detail-list--docs).
- **Not for** a trend. Use a [chart](?path=/docs/components-chart--docs), with the table under it if people need the numbers.
- **Not for** layout.

## How to use it

- **Put the name in the first column,** and then the numbers people compare.
- **Align numbers to the right** with \`text-right tabular-nums\`, heading included. The digits line up, and sizes are easy to compare.
- **Show the most useful order first,** and use a [sort button](?path=/docs/components-sort-button--docs) for the columns people want to sort.
- **Leave out columns** that are empty or the same in every row.
- **Mark a selected row** with \`data-state="selected"\`.
- **Add a bar under each row** with [table bar](?path=/docs/components-table-bar--docs), to show size at a glance.

## Accessibility

Name the table with a \`TableCaption\`, or an \`aria-label\`. For a sorted column, set \`aria-sort\` on its \`TableHead\`. If a whole row can be pressed, also put a real button or link in its first cell. Keyboard users can't reach the row itself.
`,
    docs: {
      description: {
        component: `Rows and columns of data, as a real \`<table>\`.`,
      },
    },
  },
})

type Page = { path: string; visits: number; visitors: number }

const PAGES: Page[] = [
  { path: "/", visits: 412, visitors: 301 },
  { path: "/blog/design-systems", visits: 268, visitors: 240 },
  { path: "/work", visits: 157, visitors: 133 },
  { path: "/about", visits: 64, visitors: 61 },
]

export const Default = meta.story({
  parameters: note(
    `A name, two numbers and a caption that says what the table shows.`
  ),
  render: () => (
    <Table>
      <TableCaption>Top pages, last 7 days</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Page</TableHead>
          <TableHead className="text-right">Visits</TableHead>
          <TableHead className="text-right">Visitors</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PAGES.map((page) => (
          <TableRow key={page.path}>
            <TableCell>{page.path}</TableCell>
            <TableCell className="text-right tabular-nums">
              {page.visits}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {page.visitors}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
})

type SortKey = "path" | "visits"

function SortableTable() {
  const [sort, setSort] = React.useState<{ key: SortKey; dir: SortDirection }>({
    key: "visits",
    dir: "desc",
  })
  const directionOf = (key: SortKey): SortDirection =>
    sort.key === key ? sort.dir : "none"
  const toggle = (key: SortKey) =>
    setSort((s) => ({
      key,
      dir: s.key === key && s.dir === "desc" ? "asc" : "desc",
    }))
  const rows = [...PAGES].sort((a, b) => {
    const order =
      sort.key === "path" ? a.path.localeCompare(b.path) : a.visits - b.visits
    return sort.dir === "asc" ? order : -order
  })

  return (
    <Table aria-label="Top pages">
      <TableHeader>
        <TableRow>
          <TableHead aria-sort={ARIA_SORT[directionOf("path")]}>
            <SortButton
              direction={directionOf("path")}
              onClick={() => toggle("path")}
            >
              Page
            </SortButton>
          </TableHead>
          <TableHead
            aria-sort={ARIA_SORT[directionOf("visits")]}
            className="text-right"
          >
            <SortButton
              direction={directionOf("visits")}
              onClick={() => toggle("visits")}
            >
              Visits
            </SortButton>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((page) => (
          <TableRow key={page.path}>
            <TableCell>{page.path}</TableCell>
            <TableCell className="text-right tabular-nums">
              {page.visits}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// Sortable headings, the way pilota sorts its tables. The sorting itself is
// plain code in the story; the table only shows the result.
export const Sortable = meta.story({
  parameters: note(
    `Press a heading to sort by it, and again to turn it around. The sorting is plain code in the example, and the table only shows the result.`
  ),
  render: () => <SortableTable />,
  play: async ({ canvas }) => {
    const pageHead = canvas.getByRole("columnheader", { name: "Page" })
    const visitsHead = canvas.getByRole("columnheader", { name: "Visits" })
    await expect(visitsHead).toHaveAttribute("aria-sort", "descending")
    await expect(pageHead).toHaveAttribute("aria-sort", "none")

    await userEvent.click(canvas.getByRole("button", { name: "Page" }))
    await expect(pageHead).toHaveAttribute("aria-sort", "descending")
    await expect(visitsHead).toHaveAttribute("aria-sort", "none")
    await expect(canvas.getAllByRole("row")[1]).toHaveTextContent("/work")

    await userEvent.click(canvas.getByRole("button", { name: "Page" }))
    await expect(pageHead).toHaveAttribute("aria-sort", "ascending")
    await expect(canvas.getAllByRole("row")[1]).toHaveTextContent(/^\/412$/)
  },
})

function ClickableTable() {
  const [selected, setSelected] = React.useState("/blog/design-systems")
  return (
    <Table aria-label="Visits">
      <TableHeader>
        <TableRow>
          <TableHead>Page</TableHead>
          <TableHead className="text-right">Visits</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PAGES.map((page) => (
          <TableRow
            key={page.path}
            data-state={selected === page.path ? "selected" : undefined}
            className="cursor-pointer"
            onClick={() => setSelected(page.path)}
          >
            <TableCell>
              <Button
                variant="link"
                size="xs"
                className="px-0"
                aria-pressed={selected === page.path}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelected(page.path)
                }}
              >
                {page.path}
              </Button>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {page.visits}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// A selected row, and rows you can click; each also has a real button.
export const SelectedAndClickable = meta.story({
  parameters: note(
    `Press anywhere on a row to select it. The name in the first cell is a real button, so it works with the keyboard too.`
  ),
  render: () => <ClickableTable />,
})
