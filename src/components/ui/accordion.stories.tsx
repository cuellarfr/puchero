import { expect, userEvent, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, toggle } from "@/docs/controls"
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
      usage: `
## When to use it

- **Good for** questions and answers, extra details and settings most people skip: anything where each person needs one or two sections.
- **Not for** something everyone has to read. Closed text is easy to miss, so leave it on the page.
- **Not for** two or three short paragraphs. Opening them takes longer than reading them.
- To switch between views of the same thing, use [tabs](?path=/docs/components-tabs--docs).

## How to use it

- **Write headings that stand alone.** People choose by the heading, so say what's inside: "Does it use cookies?", not "More information".
- **Start with one section open** if most people come for it: \`defaultValue={["visitors"]}\`. The value is always a list, even for one section.
- **One section is open at a time.** Add \`multiple\` when people may want to compare sections.
- **Let the browser's search find closed text** with \`hiddenUntilFound\`. Without it, ⌘F skips every closed section.
- **Use \`disabled\` rarely.** The last heading in the example shows how it looks: grey, with no reason why. If there's nothing to show yet, it's usually better to leave the section out.

## Accessibility

Each heading is an \`<h3>\` with a button inside, so put the accordion under an \`<h2>\`. Tab moves between headings, and Enter or Space opens one. Screen readers say whether each section is open.
`,
      docs: {
        description: {
          component:
            "A list of headings that open to show the text under them. It keeps a long page short, and lets people go straight to the part they came for.",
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
  parameters: {
    ...controls("multiple", "disabled"),
    ...note(
      "Three questions, with the first one open. Open another, and the first closes."
    ),
  },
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
  parameters: note(
    "With `multiple`, opening a section leaves the others open. Use it when people compare answers or read several in a row. The page gets longer as they go, so keep each section short."
  ),
  render: () => <Questions multiple />,
})
