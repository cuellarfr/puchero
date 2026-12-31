import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { SIDES, controls, note, toggle } from "@/docs/controls"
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
      usage: `
## When to use it

- **Good for** detail on a row in a table or a list. People can look at one, close it and go on from the same place.
- **Not for** a short task. Use a [dialog](?path=/docs/components-dialog--docs).
- **Not for** something people want to share or save. Give it a page with its own address.
- On phones, a [drawer](?path=/docs/components-drawer--docs) is easier to reach and can be swiped away.

## How to use it

- **Open it from the right,** which is the default \`side\` on \`SheetContent\`. Use \`left\` for navigation, and \`top\` or \`bottom\` rarely.
- **Start with what people pressed:** the title says which item this is, and the description adds a fact or two.
- **Lay out the facts** in a [detail list](?path=/docs/components-detail-list--docs).
- **Make it wider with the same prefix as shadcn's own rules,** or theirs win: \`className="data-[side=right]:w-full data-[side=right]:sm:max-w-xl"\`.

## Accessibility

Always include a \`SheetTitle\`, which names it for screen readers. Focus moves inside when it opens, and back to the button when it closes. Escape closes it.
`,
      docs: {
        description: {
          component: `A panel that slides in from an edge, over the page, to show more about one item.`,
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
  parameters: {
    ...controls("side", "showCloseButton"),
    ...note(
      `How pilota uses it: one visit from the list, in a wider sheet. The controls open it from the other edges.`
    ),
  },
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

// Open, so the panel itself is checked for accessibility in both themes. The
// title is long, to see that it stays clear of the close button.
export const Open = meta.story({
  render: () => (
    <Sheet defaultOpen>
      <SheetTrigger render={<Button variant="outline">Open visit</Button>} />
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>
            Visit from Mount Pleasant, South Carolina, United States
          </SheetTitle>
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
