import { toast } from "sonner"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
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
      usage: `
## When to use it

- **Good for** saying that something worked when the page doesn't show it, such as "Link copied".
- **Good for** offering "Undo" after an action, in place of a question before it.
- **Not for** an error people have to act on. Use an [alert](?path=/docs/components-alert--docs) in the page: a toast is easy to miss.
- **Not for** something people can already see. If the row is gone, "Row deleted" adds nothing, unless you offer to undo it.

## How to use it

- **Put one \`<Toaster />\` in the app,** near the root. Then call \`toast("Link copied")\` from anywhere, with \`toast\` from \`sonner\`.
- **Write three to five words,** in the past: what happened, not "Success!".
- **Pick a type if it helps:** \`toast.success\`, \`toast.error\` and the others add an icon.
- **Give people more time with an action.** It leaves after 4 seconds, so set \`duration: 10000\` when there's something to press. It also waits while people point at it.
- **Import it from \`sonner\`,** the file's name in shadcn: \`import { Toaster } from "@/components/ui/sonner"\`.

## Accessibility

Screen readers announce it without moving focus. Because it leaves, never make it the only way to do something: whatever "Undo" does should be possible from the page too.
`,
      docs: {
        description: {
          component: `A short message that appears at the edge of the window and leaves by itself, made with [Sonner](https://sonner.emilkowal.ski).`,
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
  parameters: {
    ...controls("message", "description", "type", "position"),
    ...note(
      `Press the button to show one. The controls change the words, the type and the corner it appears in.`
    ),
  },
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
  parameters: note(
    `It stays for 10 seconds, so people have time to read it and press "Undo".`
  ),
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
