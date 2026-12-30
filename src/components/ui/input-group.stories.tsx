import { SearchIcon, XIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { Field, FieldLabel } from "./field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group"

const meta = preview
  .type<{
    args: {
      placeholder?: string
      iconSide?: "inline-start" | "inline-end"
      disabled?: boolean
    }
  }>()
  .meta({
    title: "Components/Input group",
    component: InputGroup,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** a search with its icon, a fixed part of a value such as "https://", or a small action on the field.
- **Not for** decoration. An envelope beside a field labeled "Email" says the same thing twice.
- For a button that sends the value, a [button group](?path=/docs/components-button-group--docs) is clearer: the button sits beside the field.

## How to use it

- **Use the group's own controls:** \`InputGroupInput\` or \`InputGroupTextarea\`, not \`Input\` or \`Textarea\`. Otherwise you get a box inside a box.
- **Place the \`InputGroupAddon\` with \`align\`:** \`inline-start\` is the default, then \`inline-end\`, \`block-start\` and \`block-end\`.
- **Write the addon after the field in the code,** wherever it shows, so focus reaches the field first.
- **Keep it to one or two things** inside. More leaves no room to type.

## Accessibility

It still needs a label: neither the icon nor the word is one. An icon button inside needs its own \`aria-label\`, such as "Clear search". With \`InputGroupInput\`, pressing the icon or the word moves focus to the field.
`,
      docs: {
        description: {
          component: `A text field with something inside it: an icon, a word or a button.`,
        },
      },
    },
    decorators: [
      (Story) => (
        <div className="w-72">
          <Story />
        </div>
      ),
    ],
  })

export const Search = meta.story({
  args: {
    placeholder: "Search pages",
    iconSide: "inline-start",
    disabled: false,
  },
  argTypes: {
    placeholder: text,
    iconSide: oneOf("inline-start", "inline-end"),
    disabled: toggle,
  },
  parameters: {
    ...controls("placeholder", "iconSide", "disabled"),
    ...note(
      `An icon that says what it's for, and a button to empty it. Press the icon and the field gets focus.`
    ),
  },
  render: ({ placeholder, iconSide, disabled }) => (
    <InputGroup data-disabled={disabled}>
      <InputGroupInput
        aria-label="Search pages"
        placeholder={placeholder}
        disabled={disabled}
      />
      <InputGroupAddon align={iconSide}>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Clear search">
          <XIcon aria-hidden="true" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas, canvasElement }) => {
    // Pressing the icon moves focus to the field.
    await userEvent.click(canvasElement.querySelector(".lucide-search")!)
    const field = canvas.getByRole("textbox", { name: "Search pages" })
    await expect(field).toHaveFocus()
    await userEvent.type(field, "blog")
    await expect(field).toHaveValue("blog")
    // Empty it again, so the placeholder control has something to show.
    await userEvent.clear(field)
  },
})

export const WithText = meta.story({
  parameters: note(
    `The fixed part stays in view, so nobody types it. Remember to add it back when you save the value.`
  ),
  render: () => (
    <Field>
      <FieldLabel htmlFor="address">Address</FieldLabel>
      <InputGroup>
        <InputGroupInput id="address" defaultValue="cuellar.fr" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  ),
})

export const WithTextarea = meta.story({
  parameters: note(
    `With \`align="block-end"\`, a row goes under the text. Use it for a note with its own Save button.`
  ),
  render: () => (
    <InputGroup>
      <InputGroupTextarea aria-label="Note" placeholder="Add a note" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Only you can see it</InputGroupText>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          Save
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
})
