import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf } from "@/docs/controls"
import { Button } from "./button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "./button-group"
import { Input } from "./input"

const meta = preview.meta({
  title: "Components/Button group",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** two to four actions on one thing: moving through weeks, zooming, or a main action with more choices beside it.
- **Not for** picking one of several options. These are actions, and none of them stays on. Use a [toggle group](?path=/docs/components-toggle-group--docs).
- **Not for** unrelated actions that only happen to be neighbors. Leave a gap between those.
- With more than four, use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).

## How to use it

- **Use \`outline\` buttons,** so the shared lines show where each one ends.
- **Between filled buttons, add a \`ButtonGroupSeparator\`.** Without it, they look like one button.
- **Keep one size** for everything in the group.
- **Mix in other controls** when they're part of the action: an [input](?path=/docs/components-input--docs), a [select](?path=/docs/components-select--docs), or \`ButtonGroupText\` for a fixed word.

## Accessibility

Give the group an \`aria-label\` that says what the buttons are for, such as "Week". Each icon button still needs its own name.
`,
    docs: {
      description: {
        component: `Buttons that belong together, joined in a row, such as back and forward. Joining them shows that they act on the same thing.`,
      },
    },
  },
})

export const Default = meta.story({
  args: { orientation: "horizontal" },
  argTypes: { orientation: oneOf("horizontal", "vertical") },
  parameters: {
    ...controls("orientation"),
    ...note(
      `Moves through time, with the current week in the middle. The controls turn it into a column.`
    ),
  },
  render: ({ orientation }) => (
    <ButtonGroup aria-label="Week" orientation={orientation}>
      <Button variant="outline" size="icon" aria-label="Previous week">
        <ChevronLeftIcon aria-hidden="true" />
      </Button>
      <Button variant="outline">This week</Button>
      <Button variant="outline" size="icon" aria-label="Next week">
        <ChevronRightIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  ),
})

export const Split = meta.story({
  parameters: note(
    `The main action on the left, and other ways to do it on the right. The arrow would open a [dropdown menu](?path=/docs/components-dropdown-menu--docs).`
  ),
  render: () => (
    <ButtonGroup aria-label="Export">
      <Button>Export</Button>
      <ButtonGroupSeparator />
      <Button size="icon" aria-label="More ways to export">
        <ChevronDownIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  ),
})

export const WithInput = meta.story({
  parameters: note(
    `A fixed word, a field and the button that sends it. This works for one short value. For more, use a [field](?path=/docs/components-field--docs) and a form.`
  ),
  render: () => (
    <ButtonGroup aria-label="Add a site" className="w-72">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Address" placeholder="example.com" />
      <Button variant="outline">Add</Button>
    </ButtonGroup>
  ),
})

export const Vertical = meta.story({
  parameters: note(
    `Use \`orientation="vertical"\` when the buttons act up and down, or when there's no room for a row.`
  ),
  render: () => (
    <ButtonGroup aria-label="Order" orientation="vertical">
      <Button variant="outline">Move up</Button>
      <Button variant="outline">Move down</Button>
    </ButtonGroup>
  ),
})
