import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
import { StatusDot } from "./status-dot"

const meta = preview.meta({
  title: "Components/Status dot",
  component: StatusDot,
  tags: ["autodocs"],
  args: { status: "success", children: "3 online" },
  argTypes: { status: oneOf("success", "destructive", "off"), children: text },
  parameters: {
    usage: `
## When to use it

- **Good for** a state that can change: who's online, or whether something is connected.
- **Not for** a category, such as a type of device. Use a [badge](?path=/docs/components-badge--docs).
- **Not for** a problem people have to fix now. Use an [alert](?path=/docs/components-alert--docs), which is harder to miss.

## How to use it

- **Pick the \`status\`:** \`success\`, \`destructive\` or \`off\`, which is an empty ring.
- **Always write the words.** Keep them short, and put a number first when there is one.
- **Use \`off\` for "nothing right now",** and \`destructive\` only when something is wrong. Nobody online isn't an error.
- **Orange isn't a status.** In puchero it only marks what's current.

## Accessibility

The dot says nothing to a screen reader, or to someone who can't tell green from red, so the words carry the meaning. If the state changes while people watch, put it inside an element with \`aria-live="polite"\`.
`,
    ...controls("status", "children"),
    docs: {
      description: {
        component: `puchero's own component. It's a small dot with a few words that say how something is doing, such as "3 online" beside a page title.`,
      },
    },
  },
})

export const Success = meta.story({
  parameters: note(
    `Everything works, or someone is there. This is the default.`
  ),
})

export const Destructive = meta.story({
  parameters: note(`Something is wrong. Say what, in two or three words.`),
  args: { status: "destructive", children: "Not connected" },
})

export const Off = meta.story({
  parameters: note(
    `An empty ring, for nothing to report. The shape differs too, so it doesn't depend on color.`
  ),
  args: { status: "off", children: "Nobody online" },
})
