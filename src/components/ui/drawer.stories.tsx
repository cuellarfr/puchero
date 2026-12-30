import * as React from "react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, toggle } from "@/docs/controls"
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
    usage: `
## When to use it

- **Good for** detail or a few choices on a phone, close to the thumb.
- **Not for** wide screens, where it covers a lot and says little. Use a [sheet](?path=/docs/components-sheet--docs) for detail and a [dialog](?path=/docs/components-dialog--docs) for a task.
- **Not for** a list of actions. Use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).

## How to use it

- **Show the handle** with \`showSwipeHandle\`. It tells people that they can swipe.
- **Add a \`DrawerClose\` button too,** because not everyone can swipe.
- **Keep it short,** so part of the page stays in view and people know where they are.
- **Change the edge** with \`swipeDirection\`: \`down\` is the default, then \`up\`, \`left\` and \`right\`.

## Accessibility

Always include a \`DrawerTitle\`, which names it for screen readers. Focus moves inside when it opens, and back to the button when it closes. Escape and a press outside close it.
`,
    docs: {
      description: {
        component: `A panel that slides up from the bottom edge, and that people can swipe away. It's made for phones.`,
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
  parameters: {
    ...controls("swipeDirection", "showSwipeHandle"),
    ...note(
      `One visit in a drawer. Swipe or drag it down, press Close, or press Escape.`
    ),
  },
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
