import { ArrowRight, Plus, RefreshCw } from "lucide-react"
import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "./button"

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  parameters: {
    usage: `
## When to use it

- **Good for** an action that changes something, sends something or opens something on this page.
- **Not for** going to another page. Use a link, or a link that looks like a button, as in the last example below.
- **Not for** a setting that stays on. Use a [switch](?path=/docs/components-switch--docs) or a [toggle](?path=/docs/components-toggle--docs).
- For several related actions with little room, use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).

## How to use it

- **Use one \`default\` button in each part of the page.** It's for the main action. If two look equally important, people have to stop and choose.
- **Pick the variant by weight:** \`outline\` and \`secondary\` for other actions, \`ghost\` inside toolbars and tables, \`link\` for a minor action in text, and \`destructive\` for one that deletes.
- **Start the label with a verb,** and say what happens: "Add site", not "OK".
- **Use \`disabled\` with care.** It gives no reason why. In a form, it's often better to let people press it and then show what's missing.

## Accessibility

A button with only an icon needs an \`aria-label\`, and the icon needs \`aria-hidden="true"\`. Don't use \`render={<a />}\` for a link: Base UI adds \`role="button"\`, so screen readers announce the wrong thing.
`,
    layout: "centered",
    ...controls("variant", "size", "disabled", "children"),
    docs: {
      description: {
        component: `The main way to act on a page: save, sign in, export. A button does something here, while a link goes somewhere else.`,
      },
    },
  },
  tags: ["autodocs"],
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    disabled: false,
  },
  argTypes: {
    variant: oneOf(
      "default",
      "outline",
      "secondary",
      "ghost",
      "destructive",
      "link"
    ),
    size: oneOf(
      "default",
      "xs",
      "sm",
      "lg",
      "icon",
      "icon-xs",
      "icon-sm",
      "icon-lg"
    ),
    disabled: toggle,
    children: text,
  },
})

// Variants that pilota uses

export const Default = meta.story({
  parameters: note(
    `For the main action. Try the other variants and sizes with the controls.`
  ),
})

export const Outline = meta.story({
  parameters: note(
    `For an action that matters less than the main one, such as Cancel beside Save.`
  ),
  args: { variant: "outline" },
})

export const Secondary = meta.story({
  parameters: note(
    `The same weight as \`outline\`, but filled with grey. Pick one of the two and keep to it within a page.`
  ),
  args: { variant: "secondary" },
})

export const Ghost = meta.story({
  parameters: note(
    `No line and no fill until people point at it. Use it where many buttons sit together, such as a toolbar or a table.`
  ),
  args: { variant: "ghost" },
})

export const Link = meta.story({
  parameters: note(
    `Looks like a link, but it's still a button. Use it for a minor action in a line of text, such as "Clear all".`
  ),
  args: { variant: "link" },
})

// Sizes that pilota uses

export const Small = meta.story({
  parameters: note(`For toolbars, card headers and other tight places.`),
  args: { size: "sm" },
})

export const Large = meta.story({
  parameters: note(
    `For a button that stands alone, such as the one on a sign-in page.`
  ),
  args: { size: "lg" },
})

export const Icon = meta.story({
  // The icon is an element, not text, so it has no control.
  parameters: {
    ...controls("variant", "size", "disabled"),
    ...note(
      `Only an icon, in a square. Use it for actions people already know, such as refresh, and add a [tooltip](?path=/docs/components-tooltip--docs) with the name.`
    ),
  },
  args: {
    size: "icon",
    variant: "outline",
    "aria-label": "Refresh",
    children: <RefreshCw aria-hidden="true" />,
  },
})

export const IconExtraSmall = meta.story({
  // The icon is an element, not text, so it has no control.
  parameters: {
    ...controls("variant", "size", "disabled"),
    ...note(
      `The smallest icon button, for the corner of a card or a table row. It's a small target, so leave space around it.`
    ),
  },
  name: "Icon XS",
  args: {
    size: "icon-xs",
    variant: "ghost",
    "aria-label": "Add",
    children: <Plus aria-hidden="true" />,
  },
})

// A Lucide icon next to the text. data-icon tells the button which side
// the icon is on, so it can tighten the padding on that side.
export const WithIcon = meta.story({
  // The icon is an element, not text, so it has no control.
  parameters: {
    ...controls("variant", "size", "disabled"),
    ...note(
      `Use \`data-icon="inline-end"\` for an icon after the text and \`inline-start\` for one before it. The button then tightens the padding on that side.`
    ),
  },
  args: {
    children: (
      <>
        Next
        <ArrowRight data-icon="inline-end" aria-hidden="true" />
      </>
    ),
  },
})

// A link that looks like a button. Use buttonVariants on a plain <a>, as
// shadcn's docs say. Don't use <Button render={<a />} nativeButton={false}>:
// Base UI's Button always adds role="button", so screen readers would
// announce a button that actually goes to another page.
// Wrap it in cn() so clashing classes are removed, as Button does itself;
// without it, the outline's border loses to border-transparent.
export const AsLink = meta.story({
  parameters: {
    ...controls(),
    ...note(
      `A real link with a button's looks: put \`cn(buttonVariants(...))\` on a plain \`<a>\`. People can still open it in a new tab.`
    ),
  },
  render: () => (
    <a
      href="https://ui.shadcn.com"
      className={cn(buttonVariants({ variant: "outline" }))}
    >
      Open shadcn
    </a>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Open shadcn" })
    await expect(link).toHaveAttribute("href", "https://ui.shadcn.com")
  },
})
