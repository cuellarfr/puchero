import { toast } from "sonner"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
import { Button } from "./button"
import { Toaster } from "./sonner"

const meta = preview
  .type<{
    args: {
      message?: string
      description?: string
      type?: "message" | "success" | "info" | "warning" | "error"
    }
  }>()
  .meta({
    title: "Components/Toast",
    component: Toaster,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `A short message that appears at the edge of the window and leaves by itself, made with [Sonner](https://sonner.emilkowal.ski).

- Put one \`<Toaster />\` in the app, near the root. Then call \`toast("Link copied")\` from anywhere, with \`toast\` from \`sonner\`.
- Use it for something that worked, or to offer "Undo". For an error people have to act on, use an alert in the page: a toast is easy to miss.
- \`toast.success\`, \`toast.error\` and the others add an icon. The words still have to say what happened.
- It leaves after 4 seconds, and waits while the pointer is on it. With an action, give people longer: \`duration: 10000\`.
- The file is called \`sonner\`, as in shadcn: \`import { Toaster } from "@/components/ui/sonner"\`.`,
        },
      },
    },
    // Start clean, but leave the toast up afterwards, for the accessibility check.
    beforeEach: () => {
      toast.dismiss()
    },
  })

export const Default = meta.story({
  args: {
    message: "Link copied",
    description: "",
    type: "message",
    position: "bottom-right",
  },
  argTypes: {
    message: text,
    description: text,
    type: oneOf("message", "success", "info", "warning", "error"),
    position: oneOf(
      "top-left",
      "top-center",
      "top-right",
      "bottom-left",
      "bottom-center",
      "bottom-right"
    ),
  },
  parameters: controls("message", "description", "type", "position"),
  render: ({ message, description, type = "message", position }) => (
    <>
      <Button
        variant="outline"
        onClick={() => toast[type](message, { description })}
      >
        Copy link
      </Button>
      <Toaster position={position} />
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Copy link" }))
    await waitFor(() => expect(body.getByText("Link copied")).toBeVisible())
  },
})

export const WithUndo = meta.story({
  render: () => (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Filter removed", {
            description: "Showing visits from every country.",
            duration: 10000,
            action: { label: "Undo", onClick: () => toast("Filter is back") },
          })
        }
      >
        Remove filter
      </Button>
      <Toaster />
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole("button", { name: "Remove filter" }))
    await waitFor(() =>
      expect(body.getByRole("button", { name: "Undo" })).toBeVisible()
    )
  },
})
