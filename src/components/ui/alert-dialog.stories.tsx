import { expect, fn, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog"
import { Button } from "./button"

const meta = preview
  .type<{
    args: { size?: "default" | "sm"; title?: string; description?: string }
  }>()
  .meta({
    title: "Components/Alert dialog",
    component: AlertDialog,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `A question to answer before something that can't be undone, such as deleting a site.

- The title asks the question, and the description says what will be lost.
- The buttons say what they do: "Delete site" and "Keep it", not "Yes" and "No".
- A click outside doesn't close it, so nobody skips the question by accident. Escape cancels.
- \`AlertDialogAction\` doesn't close the dialog. Close it yourself with \`open\` and \`onOpenChange\` once the work is done.
- Don't use it for things people can undo. Do them right away, and offer "Undo" in a toast.`,
        },
      },
    },
  })

const onDelete = fn()

function DeleteSite({
  defaultOpen,
  size,
  title = "Delete cuellar.fr?",
  description = "This deletes its 1,284 visits too. You can't undo it.",
}: {
  defaultOpen?: boolean
  size?: "default" | "sm"
  title?: string
  description?: string
}) {
  return (
    <AlertDialog defaultOpen={defaultOpen}>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete site
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onDelete}>
            Delete site
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const Default = meta.story({
  args: {
    size: "default",
    title: "Delete cuellar.fr?",
    description: "This deletes its 1,284 visits too. You can't undo it.",
  },
  argTypes: { size: oneOf("default", "sm"), title: text, description: text },
  parameters: controls("size", "title", "description"),
  render: ({ size, title, description }) => (
    <DeleteSite size={size} title={title} description={description} />
  ),
  play: async ({ canvas, canvasElement }) => {
    onDelete.mockClear()
    const trigger = canvas.getByRole("button", { name: "Delete site" })
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(trigger)
    const dialog = await body.findByRole("alertdialog", {
      name: "Delete cuellar.fr?",
    })

    // Cancelling closes it, deletes nothing and gives focus back.
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Keep it" })
    )
    await waitFor(() =>
      expect(body.queryByRole("alertdialog")).not.toBeInTheDocument()
    )
    await expect(onDelete).not.toHaveBeenCalled()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the dialog itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <DeleteSite defaultOpen />,
  tags: ["!autodocs"],
})
