import { expect, userEvent, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, toggle } from "@/docs/controls"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

const meta = preview
  .type<{ args: { multiple?: boolean; disabled?: boolean } }>()
  .meta({
    title: "Components/Accordion",
    component: Accordion,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `Headings that open and close the text under them, such as a list of questions.

- Use it when people need only one or two of the sections. If they'll read most of it, show it all.
- One section is open at a time. For several, use \`multiple\`.
- \`defaultValue={["visitors"]}\` opens a section at the start. The value is always a list.
- Each heading is an \`<h3>\`. The arrow turns when the section is open.
- For views of the same thing, use tabs.`,
        },
      },
    },
    decorators: [
      (Story) => (
        <div className="w-96 max-w-full">
          <Story />
        </div>
      ),
    ],
  })

function Questions({
  multiple,
  disabled,
}: {
  multiple?: boolean
  disabled?: boolean
}) {
  return (
    <Accordion
      // Start again when it changes, so the control shows its effect.
      key={String(multiple)}
      multiple={multiple}
      disabled={disabled}
      defaultValue={multiple ? ["visitors", "cookies"] : ["visitors"]}
    >
      <AccordionItem value="visitors">
        <AccordionTrigger>How are visitors counted?</AccordionTrigger>
        <AccordionContent>
          <p>
            One person on one device, for one day. Someone who comes back
            tomorrow counts again.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="cookies">
        <AccordionTrigger>Does it use cookies?</AccordionTrigger>
        <AccordionContent>
          <p>
            No. The <a href="#privacy">privacy page</a> says what it keeps.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="sales">
        <AccordionTrigger disabled>Can it count sales?</AccordionTrigger>
        <AccordionContent>Not yet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export const Default = meta.story({
  args: { multiple: false, disabled: false },
  argTypes: { multiple: toggle, disabled: toggle },
  parameters: controls("multiple", "disabled"),
  render: ({ multiple, disabled }) => (
    <Questions multiple={multiple} disabled={disabled} />
  ),
  play: async ({ canvas }) => {
    const visitors = canvas.getByRole("button", { name: /visitors/ })
    const cookies = canvas.getByRole("button", { name: /cookies/ })

    // Opening one section closes the other.
    await expect(visitors).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(cookies)
    await expect(cookies).toHaveAttribute("aria-expanded", "true")
    await expect(visitors).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(canvas.queryByText(/One person/)).not.toBeInTheDocument()
    )
    await waitFor(() => expect(canvas.getByText(/privacy page/)).toBeVisible())
  },
})

export const SeveralOpen = meta.story({
  render: () => <Questions multiple />,
})
