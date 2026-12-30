import { expect, fn, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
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
      usage: `
## When to use it

- **Good for** the few actions that lose something for good.
- **Not for** something people can undo. Do it right away, and offer "Undo" in a [toast](?path=/docs/components-toast--docs). It's faster, and safer too.
- **Not for** messages with nothing to decide. Use an [alert](?path=/docs/components-alert--docs).
- **Not for** a task with fields. Use a [dialog](?path=/docs/components-dialog--docs).
- If people see it every day, they stop reading it. Save it for what matters.

## How to use it

- **Ask the question in the title,** with the name of the thing: "Delete cuellar.fr?", not "Are you sure?".
- **Say what will be lost** in the description, with numbers if you have them.
- **Name the buttons after what they do:** "Delete site" and "Keep it", not "Yes" and "No".
- **Close it yourself when the work is done,** with \`open\` and \`onOpenChange\`. \`AlertDialogAction\` doesn't close it, so you can show an error if the work fails.

## Accessibility

It has the \`alertdialog\` role, and is named by its title. Focus moves inside, and goes back to the button when it closes. A press outside doesn't close it, so nobody skips the question by accident. Escape cancels.
`,
      docs: {
        description: {
          component: `A question people have to answer before something that can't be undone, such as deleting a site.`,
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
  parameters: {
    ...controls("size", "title", "description"),
    ...note(
      `Press the button to open it. "Keep it" closes it and changes nothing. The controls change the size and the words.`
    ),
  },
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
