import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, toggle } from "@/docs/controls"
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
      docs: {
        description: {
          component: `A text field with a list: type to search, then pick.

- Use it for a long list, such as countries. For up to about ten values, use a select.
- Give \`Combobox\` the \`items\`, and \`ComboboxList\` a function that draws each one.
- Always include a \`ComboboxEmpty\`, for when nothing matches.
- Label it with a \`FieldLabel\`, with \`htmlFor\` and the same \`id\` on \`ComboboxInput\`.
- Name the list with \`aria-label\` on \`ComboboxList\`.
- \`showClear\` adds a button that empties it.
- To pick several, use \`multiple\` with \`ComboboxChips\`, and pass \`useComboboxAnchor()\` to both the chips and the list.`,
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
  parameters: controls("showTrigger", "showClear", "disabled"),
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
  render: () => <Several />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove France" }))
    await expect(canvas.queryByText("France")).not.toBeInTheDocument()
    await expect(canvas.getByText("Spain")).toBeVisible()
  },
})
