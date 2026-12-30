import { FlaskConicalIcon } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
import { Badge } from "./badge"

const meta = preview.meta({
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "New" },
  parameters: {
    usage: `
## When to use it

- **Good for** a category or a state that's worth seeing at a glance, in a table, a list or beside a title.
- **Not for** something people press. To show a filter they can remove, use a [filter chip](?path=/docs/components-filter-chip--docs).
- **Not for** "online" and "offline". A [status dot](?path=/docs/components-status-dot--docs) is quieter and has its own colors for that.
- If every row has the same badge, it says nothing. Leave it out.

## How to use it

- **Keep it to one or two words.** For a sentence, use plain text or an [alert](?path=/docs/components-alert--docs).
- **Start with \`secondary\` or \`outline\`.** Keep \`default\`, in ink, for the one label that should stand out, and \`destructive\` for a problem.
- **Put an icon before the word** with \`data-icon="inline-start"\`, which tightens the space on that side.
- **Make it a link** with \`render={<a href="…" />}\`, and only when it leads to more about the label.

## Accessibility

The word has to say it all: red alone doesn't tell anyone that something failed. Icons are decoration, so give them \`aria-hidden="true"\`.
`,
    docs: {
      description: {
        component: `A one- or two-word label on something, such as "New" or "Phone". It tells people what kind of thing they're looking at, or what state it's in.`,
      },
    },
  },
})

export const Default = meta.story({
  args: { variant: "default" },
  argTypes: {
    variant: oneOf(
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link"
    ),
    children: text,
  },
  parameters: {
    ...controls("variant", "children"),
    ...note(`In ink, for the one label on the page that should stand out.`),
  },
})
export const Secondary = meta.story({
  argTypes: {
    variant: oneOf(
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link"
    ),
    children: text,
  },
  parameters: {
    ...controls("variant", "children"),
    ...note(
      `A quiet grey, for most labels. Several in a row stay easy to read.`
    ),
  },
  args: { variant: "secondary", children: "Phone" },
})
export const Outline = meta.story({
  argTypes: {
    variant: oneOf(
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link"
    ),
    children: text,
  },
  parameters: {
    ...controls("variant", "children"),
    ...note(
      `The quietest one, with only a line around it. Use it for a state that's normal for now, such as a draft.`
    ),
  },
  args: { variant: "outline", children: "Draft" },
})
export const Destructive = meta.story({
  argTypes: {
    variant: oneOf(
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link"
    ),
    children: text,
  },
  parameters: {
    ...controls("variant", "children"),
    ...note(
      `For something that went wrong and needs a look. If nothing is wrong, use another variant.`
    ),
  },
  args: { variant: "destructive", children: "Failed" },
})
export const WithIcon = meta.story({
  parameters: note(
    `The icon helps people find the label in a long list. The word stays, because few icons are clear without one.`
  ),
  args: {
    variant: "secondary",
    children: (
      <>
        <FlaskConicalIcon data-icon="inline-start" aria-hidden="true" />
        Test
      </>
    ),
  },
})
export const AsLink = meta.story({
  parameters: note(
    `A label that leads somewhere, such as a version that opens its release notes.`
  ),
  args: {
    variant: "outline",
    render: <a href="#releases" />,
    children: "Version 0.3.1",
  },
})
