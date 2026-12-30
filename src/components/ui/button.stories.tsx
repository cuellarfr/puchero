import { ArrowRight, Plus, RefreshCw } from "lucide-react"
import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "./button"

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
    ...controls("variant", "size", "disabled", "children"),
    docs: {
      description: {
        component: `The main way to act on a page.

- Variants: \`default\` for the main action, \`outline\` and \`secondary\` for others, \`ghost\` inside toolbars and tables, \`link\` for an action that reads like a link.
- Sizes: \`sm\`, \`default\` and \`lg\`, plus \`icon\` and \`icon-xs\` for icon-only buttons, which need \`aria-label\`.
- For a link that looks like a button, put \`cn(buttonVariants(...))\` on a plain \`<a>\`. Don't use \`render={<a />}\`: Base UI adds \`role="button"\` to it.`,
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

export const Default = meta.story({})

export const Outline = meta.story({ args: { variant: "outline" } })

export const Secondary = meta.story({ args: { variant: "secondary" } })

export const Ghost = meta.story({ args: { variant: "ghost" } })

export const Link = meta.story({ args: { variant: "link" } })

// Sizes that pilota uses

export const Small = meta.story({ args: { size: "sm" } })

export const Large = meta.story({ args: { size: "lg" } })

export const Icon = meta.story({
  // The icon is an element, not text, so it has no control.
  parameters: controls("variant", "size", "disabled"),
  args: {
    size: "icon",
    variant: "outline",
    "aria-label": "Refresh",
    children: <RefreshCw aria-hidden="true" />,
  },
})

export const IconExtraSmall = meta.story({
  // The icon is an element, not text, so it has no control.
  parameters: controls("variant", "size", "disabled"),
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
  parameters: controls("variant", "size", "disabled"),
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
  parameters: controls(),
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
