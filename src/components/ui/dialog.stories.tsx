import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, text, toggle } from "@/docs/controls"
import { Button } from "./button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
import { Field, FieldLabel } from "./field"
import { Input } from "./input"

const meta = preview
  .type<{
    args: { title?: string; description?: string; showCloseButton?: boolean }
  }>()
  .meta({
    title: "Components/Dialog",
    component: Dialog,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** a task with one to four fields that people finish before going back to the page.
- **Not for** a long form or several steps. Give those a page of their own, with an address people can go back to.
- **Not for** detail on one item. Use a [sheet](?path=/docs/components-sheet--docs), which leaves more of the page in view.
- **Not for** a warning before deleting. Use an [alert dialog](?path=/docs/components-alert-dialog--docs).

## How to use it

- **Open it only when people ask,** by pressing a button. A dialog that opens by itself gets closed unread.
- **Use the same words** for the button that opens it and the title: "Add a site".
- **Put the main button last** in \`DialogFooter\`, and say what it does: "Add site", not "OK".
- **Don't open a dialog from a dialog.** Do the second step in the same one.
- **Make it wider if you need to.** It's at most 384px, and \`className="sm:max-w-lg"\` gives it more room.

## Accessibility

Always include a \`DialogTitle\`, which names it for screen readers. Focus moves inside when it opens, and back to the button when it closes. Escape, the X and a press outside all close it, so don't lose what people typed without asking.
`,
      docs: {
        description: {
          component: `A small window over the page, for one short task such as adding a site.`,
        },
      },
    },
  })

function AddSite({
  defaultOpen,
  title = "Add a site",
  description = "Its visits show up here after the first one.",
  showCloseButton,
}: {
  defaultOpen?: boolean
  title?: string
  description?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        Add a site
      </DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="site">Address</FieldLabel>
          <Input id="site" placeholder="example.com" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Add site</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export const Default = meta.story({
  args: {
    title: "Add a site",
    description: "Its visits show up here after the first one.",
    showCloseButton: true,
  },
  argTypes: { title: text, description: text, showCloseButton: toggle },
  parameters: {
    ...controls("title", "description", "showCloseButton"),
    ...note(
      `One field and two buttons. Press Escape to close it, and see focus go back to the button.`
    ),
  },
  render: ({ title, description, showCloseButton }) => (
    <AddSite
      title={title}
      description={description}
      showCloseButton={showCloseButton}
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole("button", { name: "Add a site" })
    const body = within(canvasElement.ownerDocument.body)

    // Opening shows a dialog named by its title, with focus inside.
    await userEvent.click(trigger)
    const dialog = await body.findByRole("dialog", { name: "Add a site" })
    await waitFor(() =>
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    )

    // Escape closes it and gives focus back to the button.
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the dialog itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <AddSite defaultOpen />,
  tags: ["!autodocs"],
})
