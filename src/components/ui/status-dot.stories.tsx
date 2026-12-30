import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
import { StatusDot } from "./status-dot"

const meta = preview.meta({
  title: "Components/Status dot",
  component: StatusDot,
  tags: ["autodocs"],
  args: { status: "success", children: "3 online" },
  argTypes: { status: oneOf("success", "destructive", "off"), children: text },
  parameters: {
    ...controls("status", "children"),
    docs: {
      description: {
        component: `puchero's own component: a small dot with a few words, such as "3 online" beside a page title.

- \`status\`: \`success\` (default), \`destructive\`, or \`off\`, which is an empty ring.
- Always write the words: the dot alone says nothing to a screen reader, or to someone who can't tell green from red.
- If it changes while people watch, put it inside an element with \`aria-live="polite"\`.
- Orange isn't a status. It only marks what's current.`,
      },
    },
  },
})

export const Success = meta.story()

export const Destructive = meta.story({
  args: { status: "destructive", children: "Not connected" },
})

export const Off = meta.story({
  args: { status: "off", children: "Nobody online" },
})
