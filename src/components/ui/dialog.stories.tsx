import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, text, toggle } from "@/docs/controls"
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
      docs: {
        description: {
          component: `A small window over the page, for a short task such as adding a site.

- Always include a \`DialogTitle\`: it names the dialog for screen readers.
- Focus moves into the dialog when it opens, and back to the button when it closes. Escape, the X and a click outside close it.
- To ask before something that can't be undone, use an alert dialog. For detail on one item, use a sheet.
- The main button goes last in \`DialogFooter\`, and says what it does: "Add site", not "OK".
- It's at most 384px wide. For more, use \`className="sm:max-w-lg"\`.`,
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
  parameters: controls("title", "description", "showCloseButton"),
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
