import { FlaskConicalIcon } from "lucide-react"

import preview from "../../../.storybook/preview"
import { Badge } from "./badge"

const meta = preview.meta({
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "New" },
  parameters: {
    docs: {
      description: {
        component: `A one- or two-word label on something, such as "New" or "Phone".

- \`secondary\` and \`outline\` for most labels, \`default\` for the one that should stand out, \`destructive\` for a problem.
- A badge isn't a button. For a filter people can remove, use a filter chip. For "online" and "offline", use a status dot.
- An icon goes before the word, with \`data-icon="inline-start"\` and \`aria-hidden\`.
- To make it a link, use \`render={<a href="…" />}\`.`,
      },
    },
  },
})

export const Default = meta.story()
export const Secondary = meta.story({
  args: { variant: "secondary", children: "Phone" },
})
export const Outline = meta.story({
  args: { variant: "outline", children: "Draft" },
})
export const Destructive = meta.story({
  args: { variant: "destructive", children: "Failed" },
})
export const WithIcon = meta.story({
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
  args: {
    variant: "outline",
    render: <a href="#releases" />,
    children: "Version 0.3.1",
  },
})
