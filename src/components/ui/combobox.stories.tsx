import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, toggle } from "@/docs/controls"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "./combobox"
import { Field, FieldLabel } from "./field"

const meta = preview
  .type<{
    args: {
      showClear?: boolean
      showTrigger?: boolean
      disabled?: boolean
    }
  }>()
  .meta({
    title: "Components/Combobox",
    component: Combobox,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** a long list where people know what they're looking for, such as countries or pages.
- **Not for** a short list. Up to about ten choices, a [select](?path=/docs/components-select--docs) needs no typing.
- **Not for** free text. People have to pick from the list. To let them write anything, use an [input](?path=/docs/components-input--docs).

## How to use it

- **Pass the list as \`items\`,** and give \`ComboboxList\` a function that draws each one.
- **Always include a \`ComboboxEmpty\`** that says nothing matched. Without it, the list just disappears.
- **Add \`showClear\` when it can be empty,** so people can go back to "any".
- **To pick several, use \`multiple\`** with \`ComboboxChips\`. Pass \`useComboboxAnchor()\` to both the chips and the list, so the list opens under the whole field.
- **Use the placeholder for a hint,** such as "Any country", and never as the label.

## Accessibility

Label the field with a \`FieldLabel\`, or an \`aria-label\` on \`ComboboxInput\`, and name the list with an \`aria-label\` on \`ComboboxList\`. The arrow keys move through the list, Enter picks and Escape closes it.
`,
      docs: {
        description: {
          component: `A text field with a list under it: type to search, then pick.`,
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

const COUNTRIES = [
  "Belgium",
  "Canada",
  "France",
  "Germany",
  "Mexico",
  "Morocco",
  "Portugal",
  "Spain",
]

function Country({
  defaultOpen,
  ...field
}: {
  defaultOpen?: boolean
  placeholder?: string
  showClear?: boolean
  showTrigger?: boolean
  disabled?: boolean
}) {
  return (
    <Field>
      <FieldLabel htmlFor="country">Country</FieldLabel>
      <Combobox items={COUNTRIES} defaultOpen={defaultOpen}>
        <ComboboxInput id="country" placeholder="Any country" {...field} />
        <ComboboxContent>
          <ComboboxEmpty>No country with that name</ComboboxEmpty>
          <ComboboxList aria-label="Countries">
            {(country: string) => (
              <ComboboxItem key={country} value={country}>
                {country}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

export const Default = meta.story({
  args: {
    showTrigger: true,
    showClear: false,
    disabled: false,
  },
  argTypes: {
    showTrigger: toggle,
    showClear: toggle,
    disabled: toggle,
  },
  parameters: {
    ...controls("showTrigger", "showClear", "disabled"),
    ...note(
      `Type "mor" to see the list get shorter. The controls add a clear button and hide the arrow.`
    ),
  },
  render: ({ showTrigger, showClear, disabled }) => (
    <Country
      showTrigger={showTrigger}
      showClear={showClear}
      disabled={disabled}
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const field = canvas.getByRole("combobox", { name: "Country" })

    // Typing narrows the list, and a click picks.
    await userEvent.type(field, "mor")
    await waitFor(() => expect(body.getAllByRole("option")).toHaveLength(1))
    await userEvent.click(body.getByRole("option", { name: "Morocco" }))
    await expect(field).toHaveValue("Morocco")
    await waitFor(() =>
      expect(body.queryByRole("listbox")).not.toBeInTheDocument()
    )
  },
})

// Open, so the list itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <Country defaultOpen />,
  tags: ["!autodocs"],
})

export const WithClear = meta.story({
  parameters: note(
    `The × empties the field in one press. Use it for a filter, where "none" is a normal answer.`
  ),
  render: () => (
    <Combobox items={COUNTRIES} defaultValue="France">
      <ComboboxInput aria-label="Country" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No country with that name</ComboboxEmpty>
        <ComboboxList aria-label="Countries">
          {(country: string) => (
            <ComboboxItem key={country} value={country}>
              {country}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
})

function Several() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox items={COUNTRIES} multiple defaultValue={["France", "Spain"]}>
      <ComboboxChips ref={anchor}>
        <ComboboxValue>
          {(countries: string[]) => (
            <>
              {countries.map((country) => (
                <ComboboxChip key={country}>{country}</ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label="Countries" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No country with that name</ComboboxEmpty>
        <ComboboxList aria-label="Countries">
          {(country: string) => (
            <ComboboxItem key={country} value={country}>
              {country}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export const Multiple = meta.story({
  parameters: note(
    `Each choice becomes a chip with its own remove button. Past five or six the field gets tall, so show the choices somewhere else.`
  ),
  render: () => <Several />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove France" }))
    await expect(canvas.queryByText("France")).not.toBeInTheDocument()
    await expect(canvas.getByText("Spain")).toBeVisible()
  },
})
