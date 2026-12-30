import preview from "../../../.storybook/preview"
import { controls, text } from "@/docs/controls"
import { Input } from "./input"
import { Label } from "./label"

const meta = preview.meta({
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `The name of a form control, as a real \`<label>\`.

- Point it at its control with \`htmlFor\` and a matching \`id\`, so clicking the label focuses the control.
- In a form, prefer \`FieldLabel\` inside a \`Field\`: it's this label, laid out with the description and error.`,
      },
    },
  },
})

export const Default = meta.story({
  args: { children: "Site name" },
  argTypes: { children: text },
  parameters: controls("children"),
  render: ({ children }) => (
    <div className="flex w-72 flex-col gap-2">
      <Label htmlFor="site-name">{children}</Label>
      <Input id="site-name" placeholder="cuellar.fr" />
    </div>
  ),
})
