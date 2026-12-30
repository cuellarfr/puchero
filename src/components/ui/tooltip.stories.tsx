import { RefreshCw } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { SIDES, controls, note, text } from "@/docs/controls"
import { Button } from "./button"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

const meta = preview
  .type<{
    args: { label?: string; side?: "top" | "right" | "bottom" | "left" }
  }>()
  .meta({
    title: "Components/Tooltip",
    component: Tooltip,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** the name of an icon button, or a keyboard shortcut.
- **Not for** anything people need to finish a task. Touch screens can't hover, so many people never see it.
- **Not for** more than a short sentence, a link or a button. Use a [popover](?path=/docs/components-popover--docs).
- **Not for** repeating a label that's already in view.

## How to use it

- **Wrap the app once in \`TooltipProvider\`.** Storybook already does.
- **Attach it to your own button** with \`render\` on \`TooltipTrigger\`, so there's only one thing to focus.
- **Say what the button does,** in two to four words, with no full stop.
- **Don't put one on a \`disabled\` button.** It can't be focused, so keyboard users never see why it's off. Write the reason on the page.

## Accessibility

It adds to a name and doesn't replace it: an icon button still needs an \`aria-label\`. It opens on keyboard focus too, and Escape closes it.
`,
      layout: "centered",
      docs: {
        description: {
          component: `A few words that appear when people point at something, or reach it with the keyboard.`,
        },
      },
    },
  })

export const Default = meta.story({
  args: { label: "Refresh the data", side: "top" },
  argTypes: { label: text, side: SIDES },
  parameters: {
    ...controls("label", "side"),
    ...note(
      `Point at the button, or press Tab to reach it. The controls change the words and the side.`
    ),
  },
  render: ({ label, side }) => (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Refresh">
            <RefreshCw aria-hidden="true" />
          </Button>
        }
      />
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvas, canvasElement }) => {
    // Keyboard focus opens it, so the tooltip is tested open.
    await userEvent.tab()
    await expect(canvas.getByRole("button", { name: "Refresh" })).toHaveFocus()
    const body = within(canvasElement.ownerDocument.body)
    const tooltip = await body.findByText("Refresh the data")
    // It fades in from transparent, so wait until it's fully shown.
    await waitFor(() => expect(tooltip).toBeVisible())
  },
})
