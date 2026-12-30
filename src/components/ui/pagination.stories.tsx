import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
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
    docs: {
      description: {
        component: `Links to the pages of a long list, such as every visit.

- Each page is a link with its own address, so people can bookmark it and go back.
- \`isActive\` marks the current page, with an orange line and \`aria-current="page"\`.
- Leave out "Previous" on the first page and "Next" on the last.
- On phones, "Previous" and "Next" are only arrows. Show few numbers, with a \`PaginationEllipsis\` for the rest.
- With two pages on screen, give each \`Pagination\` its own \`aria-label\`.`,
      },
    },
  },
})

export const Default = meta.story({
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
