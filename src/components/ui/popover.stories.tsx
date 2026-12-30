import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Button } from "./button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"

const meta = preview.meta({
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A small panel next to its button, for a control or a short explanation. The page behind stays usable.

- Give it a name: a \`PopoverTitle\`, or \`aria-label\` on \`PopoverContent\`.
- For a list of actions, use a dropdown menu. For a few words about a button, use a tooltip. For a task with several fields, use a dialog.
- It's 288px wide. To fit its content, use \`className="w-auto"\`.
- Escape and a click outside close it, and focus goes back to the button.`,
      },
    },
  },
})

function AboutVisitors({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        How are visitors counted?
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Visitors</PopoverTitle>
          <PopoverDescription>
            One person on one device, for one day. Someone who comes back
            tomorrow counts again.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}

export const Default = meta.story({
  render: () => <AboutVisitors />,
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("button")
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(trigger)
    await body.findByRole("dialog", { name: "Visitors" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the panel itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <AboutVisitors defaultOpen />,
  tags: ["!autodocs"],
})
