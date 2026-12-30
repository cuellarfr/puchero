import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { ALIGN, SIDES, controls, note } from "@/docs/controls"
import { Button } from "./button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"

const meta = preview
  .type<{
    args: {
      side?: "top" | "right" | "bottom" | "left"
      align?: "start" | "center" | "end"
    }
  }>()
  .meta({
    title: "Components/Popover",
    component: Popover,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** one control that needs some room, such as a [calendar](?path=/docs/components-calendar--docs), or an explanation of two or three sentences.
- **Not for** a list of actions. Use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).
- **Not for** a few words about a button. Use a [tooltip](?path=/docs/components-tooltip--docs).
- **Not for** a task with several fields. Use a [dialog](?path=/docs/components-dialog--docs), which people don't close by accident.

## How to use it

- **Say on the button what's inside,** so nobody has to open it to find out.
- **Keep it small.** If it needs to scroll, it's too much for a popover.
- **Set the width if you need to.** It's 288px, and \`className="w-auto"\` fits it to its content.
- **Choose where it opens** with \`side\` and \`align\`. It moves by itself when there's no room.

## Accessibility

Give it a name: a \`PopoverTitle\`, or an \`aria-label\` on \`PopoverContent\`. Escape and a press outside close it, and focus goes back to the button. It opens on a press, so it works on touch screens, unlike a tooltip.
`,
      docs: {
        description: {
          component: `A small panel next to its button, for a control or a short explanation. The page behind it stays usable.`,
        },
      },
    },
  })

function AboutVisitors({
  defaultOpen,
  side,
  align = "start",
}: {
  defaultOpen?: boolean
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
}) {
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        How are visitors counted?
      </PopoverTrigger>
      <PopoverContent side={side} align={align}>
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
  args: { side: "bottom", align: "start" },
  argTypes: { side: SIDES, align: ALIGN },
  // In the middle, so there is room on every side.
  parameters: {
    ...note(
      `A short explanation that people can open when they need it. The controls move it around the button.`
    ),
    layout: "centered",
    ...controls("side", "align"),
  },
  render: ({ side, align }) => <AboutVisitors side={side} align={align} />,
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
