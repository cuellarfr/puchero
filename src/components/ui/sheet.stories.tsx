import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { SIDES, controls, toggle } from "@/docs/controls"
import { Button } from "./button"
import { Detail, DetailList } from "./detail-list"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"

const meta = preview
  .type<{
    args: {
      side?: "top" | "right" | "bottom" | "left"
      showCloseButton?: boolean
    }
  }>()
  .meta({
    title: "Components/Sheet",
    component: Sheet,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `A panel that slides in from an edge, over the page, for detail on one item.

- \`side\` on \`SheetContent\`: \`right\` (default), \`left\`, \`top\` or \`bottom\`.
- Always include a \`SheetTitle\`: it names the dialog for screen readers.
- Focus moves into the sheet when it opens, and back to the trigger when it closes; Escape closes it.
- To make a side sheet wider, use the same \`data-[side=right]:\` prefix as the stock width rules, or they win: \`className="data-[side=right]:w-full data-[side=right]:sm:max-w-xl"\`.`,
        },
      },
    },
  })

function VisitDetails() {
  return (
    <DetailList className="mx-6">
      <Detail label="Page">/blog/design-systems</Detail>
      <Detail label="Source">Newsletter</Detail>
      <Detail label="Device">Phone</Detail>
    </DetailList>
  )
}

// The way pilota uses it: one visit, from the right, made wider.
export const Visit = meta.story({
  args: { side: "right", showCloseButton: true },
  argTypes: { side: SIDES, showCloseButton: toggle },
  parameters: controls("side", "showCloseButton"),
  render: ({ side, showCloseButton }) => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Open visit</Button>} />
      <SheetContent
        side={side}
        showCloseButton={showCloseButton}
        className="data-[side=right]:w-full data-[side=right]:sm:max-w-xl"
      >
        <SheetHeader>
          <SheetTitle>Visit from Lyon</SheetTitle>
          <SheetDescription>Today at 14:32, 4 pages</SheetDescription>
        </SheetHeader>
        <VisitDetails />
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Done</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("button", { name: "Open visit" })
    const body = within(canvasElement.ownerDocument.body)

    // Opening shows a dialog named by its title, with focus inside.
    await userEvent.click(trigger)
    const dialog = await body.findByRole("dialog", { name: "Visit from Lyon" })
    await waitFor(() =>
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    )

    // Escape closes it and gives focus back to the trigger.
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the panel itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => (
    <Sheet defaultOpen>
      <SheetTrigger render={<Button variant="outline">Open visit</Button>} />
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Visit from Lyon</SheetTitle>
          <SheetDescription>Today at 14:32, 4 pages</SheetDescription>
        </SheetHeader>
        <VisitDetails />
      </SheetContent>
    </Sheet>
  ),
  // Tested and listed in the sidebar, but kept off the docs page, where it
  // would open over the page.
  tags: ["!autodocs"],
})
