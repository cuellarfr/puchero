import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination"

const meta = preview.meta({
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a long list where people look for something, compare, or come back to the same place.
- **Not for** a list that fits on one page. Leave it out.
- **Not for** the steps of a form. Those need "Back" and "Continue" [buttons](?path=/docs/components-button--docs).
- If most people only read the newest, a "Show more" button is simpler.

## How to use it

- **Give each page its own address,** so people can bookmark it, share it and go back.
- **Mark the current page** with \`isActive\`, which draws the orange line.
- **Leave out "Previous" on the first page** and "Next" on the last.
- **Show the first, the last and the ones nearby,** with a \`PaginationEllipsis\` for the rest.
- **Go back to the top** of the list when the page changes.

## Accessibility

It's a \`<nav>\`, and the current page gets \`aria-current="page"\`. With two on one page, above and below the list, give each its own \`aria-label\`. On phones "Previous" and "Next" show only arrows, but keep their names for screen readers.
`,
    docs: {
      description: {
        component: `Links to the pages of a long list, such as every visit.`,
      },
    },
  },
})

export const Default = meta.story({
  parameters: note(
    `Page 2 of 24. On a phone, the words beside the arrows go away.`
  ),
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#page-1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-3">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-24">24</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#page-3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    // They're links, and only the current page is marked.
    await expect(canvas.getAllByRole("link")).toHaveLength(6)
    await expect(
      canvas.getByRole("link", { current: "page" })
    ).toHaveTextContent("2")
  },
})
