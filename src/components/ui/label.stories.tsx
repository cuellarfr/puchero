import preview from "../../../.storybook/preview"
import { controls, note, text } from "@/docs/controls"
import { Input } from "./input"
import { Label } from "./label"

const meta = preview.meta({
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** a control outside a [field](?path=/docs/components-field--docs), in a layout of your own.
- **In a form, use \`FieldLabel\`** inside a [field](?path=/docs/components-field--docs). It's this same label, laid out with the description and the error.
- **Not for** a heading or a caption. A label always belongs to one control.

## How to use it

- **Keep it short:** a noun for a value, such as "Site name", and a phrase for a choice, such as "Show bots".
- **Leave out the colon,** and don't write it all in capitals.
- **Keep it in view.** A placeholder isn't a label: it goes away when people type.

## Accessibility

Point it at its control with \`htmlFor\` and a matching \`id\`. Screen readers then read them together, and pressing the label moves focus to the control, which gives people a bigger target.
`,
    docs: {
      description: {
        component: `The name of a form control, as a real \`<label>\`.`,
      },
    },
  },
})

export const Default = meta.story({
  args: { children: "Site name" },
  argTypes: { children: text },
  parameters: {
    ...controls("children"),
    ...note(`Press the words, and the field gets focus.`),
  },
  render: ({ children }) => (
    <div className="flex w-72 flex-col gap-2">
      <Label htmlFor="site-name">{children}</Label>
      <Input id="site-name" placeholder="cuellar.fr" />
    </div>
  ),
})
