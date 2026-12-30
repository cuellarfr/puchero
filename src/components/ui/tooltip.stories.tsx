import { RefreshCw } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { SIDES, controls, text } from "@/docs/controls"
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
      layout: "centered",
      docs: {
        description: {
          component: `A short label that appears on hover or keyboard focus.

- Wrap the app once in \`TooltipProvider\`; Storybook already does.
- Use \`render\` on \`TooltipTrigger\` to attach the tooltip to your own button, so there's only one focusable element.
- A tooltip adds to a name, it doesn't replace it: an icon-only button still needs \`aria-label\`.`,
        },
      },
    },
  })

export const Default = meta.story({
  args: { label: "Refresh the data", side: "top" },
  argTypes: { label: text, side: SIDES },
  parameters: controls("label", "side"),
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
