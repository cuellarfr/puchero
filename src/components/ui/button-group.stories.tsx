import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, oneOf } from "@/docs/controls"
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
    docs: {
      description: {
        component: `Buttons that belong together, joined in a row, such as back and forward.

- Give the group an \`aria-label\` that says what the buttons are for.
- Use \`outline\` buttons. Between filled ones, put a \`ButtonGroupSeparator\`, or they look like one button.
- An input or a select can join in too.
- These are actions. To pick one of several, use a toggle group.`,
      },
    },
  },
})

export const Default = meta.story({
  args: { orientation: "horizontal" },
  argTypes: { orientation: oneOf("horizontal", "vertical") },
  parameters: controls("orientation"),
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
  render: () => (
    <ButtonGroup aria-label="Add a site" className="w-72">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Address" placeholder="example.com" />
      <Button variant="outline">Add</Button>
    </ButtonGroup>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <ButtonGroup aria-label="Order" orientation="vertical">
      <Button variant="outline">Move up</Button>
      <Button variant="outline">Move down</Button>
    </ButtonGroup>
  ),
})
