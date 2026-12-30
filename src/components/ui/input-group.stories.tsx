import { SearchIcon, XIcon } from "lucide-react"
import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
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
      docs: {
        description: {
          component: `A text field with something inside it: an icon, a word or a button.

- Use \`InputGroupInput\` or \`InputGroupTextarea\` inside, not \`Input\` or \`Textarea\`.
- \`InputGroupAddon\` goes before the field, or after it with \`align="inline-end"\`. Write it after the field in the code either way, so focus order stays right.
- It still needs a label. An icon isn't one: use a \`FieldLabel\` or an \`aria-label\`.
- An icon button inside needs its own \`aria-label\`.`,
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
  parameters: controls("placeholder", "iconSide", "disabled"),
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
