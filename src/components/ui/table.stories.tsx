import * as React from "react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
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
    docs: {
      description: {
        component: `Rows and columns of data, as a real \`<table>\`.

- Mira's table is already compact: there's no density option to set.
- For a sortable column, put a \`SortButton\` in the \`TableHead\` and set \`aria-sort\` on the \`TableHead\` itself (\`ARIA_SORT[direction]\`), so screen readers announce the order.
- For a bar under each row, see Table bar.
- Mark a selected row with \`data-state="selected"\`.
- For a clickable row, also put a real button or link in its first cell, so keyboard users can reach it; the row's \`onClick\` is a shortcut for the mouse.
- A \`TableCaption\`, or \`aria-label\` on the table, names it.`,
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
  render: () => <ClickableTable />,
})
