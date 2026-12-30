import * as React from "react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, toggle } from "@/docs/controls"
import { Button } from "./button"
import { Detail, DetailList } from "./detail-list"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer"

const meta = preview.meta({
  title: "Components/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A panel that slides up from the bottom edge, and that people can swipe away.

- It's made for phones. On a wide screen, use a sheet for detail and a dialog for a task.
- Always include a \`DrawerTitle\`: it names the drawer for screen readers.
- \`showSwipeHandle\` shows the small bar at the top. Not everyone can swipe, so add a \`DrawerClose\` button too.
- \`swipeDirection\` picks the edge: \`down\` (the default), \`up\`, \`left\` or \`right\`.
- Escape and a press outside close it, and focus goes back to the button.`,
      },
    },
  },
})

function Visit({
  defaultOpen,
  swipeDirection,
  showSwipeHandle = true,
}: Pick<
  React.ComponentProps<typeof Drawer>,
  "defaultOpen" | "swipeDirection" | "showSwipeHandle"
>) {
  return (
    <Drawer
      defaultOpen={defaultOpen}
      swipeDirection={swipeDirection}
      showSwipeHandle={showSwipeHandle}
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        Show visit
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Visit from Lyon</DrawerTitle>
          <DrawerDescription>Today at 14:32, 4 pages</DrawerDescription>
        </DrawerHeader>
        <DetailList className="p-4">
          <Detail label="Page">/blog/design-systems</Detail>
          <Detail label="Source">Newsletter</Detail>
        </DetailList>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export const Default = meta.story({
  args: { swipeDirection: "down", showSwipeHandle: true },
  argTypes: {
    swipeDirection: oneOf("down", "up", "left", "right"),
    showSwipeHandle: toggle,
  },
  parameters: controls("swipeDirection", "showSwipeHandle"),
  render: ({ swipeDirection, showSwipeHandle }) => (
    <Visit swipeDirection={swipeDirection} showSwipeHandle={showSwipeHandle} />
  ),
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("button", { name: "Show visit" })
    const body = within(canvasElement.ownerDocument.body)

    // Opening shows a dialog named by its title, with focus inside.
    await userEvent.click(trigger)
    const drawer = await body.findByRole("dialog", { name: "Visit from Lyon" })
    await waitFor(() =>
      expect(drawer).toContainElement(document.activeElement as HTMLElement)
    )

    // Escape closes it and gives focus back to the button.
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the drawer itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <Visit defaultOpen />,
  tags: ["!autodocs"],
})
