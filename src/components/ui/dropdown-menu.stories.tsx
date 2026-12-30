import * as React from "react"
import {
  DownloadIcon,
  EllipsisIcon,
  LinkIcon,
  LogOutIcon,
  MoonIcon,
} from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { ALIGN, SIDES, controls, note } from "@/docs/controls"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./dropdown-menu"

const meta = preview
  .type<{
    args: {
      side?: "top" | "right" | "bottom" | "left"
      align?: "start" | "center" | "end"
    }
  }>()
  .meta({
    title: "Components/Dropdown menu",
    component: DropdownMenu,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** actions that don't need to be in view all the time, such as export, copy link or sign out.
- **Not for** the main action of a page. Show it as a [button](?path=/docs/components-button--docs).
- **Not for** picking a value in a form. Use a [select](?path=/docs/components-select--docs).
- **Not for** a site's links. Use a [navigation menu](?path=/docs/components-navigation-menu--docs) or a [sidebar](?path=/docs/components-sidebar--docs).

## How to use it

- **Group what belongs together** and separate the groups with a \`DropdownMenuSeparator\`. Past eight or so items, split the menu.
- **Put the most used first,** and an action that deletes last, with \`variant="destructive"\`. Ask first with an [alert dialog](?path=/docs/components-alert-dialog--docs).
- **Name a group** with a \`DropdownMenuLabel\`, inside the \`DropdownMenuGroup\` or \`DropdownMenuRadioGroup\` it names.
- **Set a width from an icon button.** The menu is as wide as its button, and at least 128px, so use a class such as \`w-48\`. At the right edge of the page, add \`align="end"\`.
- **Use radio items to pick one, and checkbox items for on and off.** The menu stays open while people choose.

## Accessibility

The button needs a name, so give an icon button an \`aria-label\`. The arrow keys move, typing a letter jumps to an item, Enter picks and Escape closes the menu, with focus back on the button.
`,
      docs: {
        description: {
          component: `A list of actions or options that opens from a button.`,
        },
      },
    },
  })

function PageMenu({
  defaultOpen,
  side,
  align,
}: {
  defaultOpen?: boolean
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
}) {
  const [period, setPeriod] = React.useState("7d")
  const [bots, setBots] = React.useState(false)

  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="icon" aria-label="Options" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52" side={side} align={align}>
        <DropdownMenuRadioGroup value={period} onValueChange={setPeriod}>
          <DropdownMenuLabel>Period</DropdownMenuLabel>
          <DropdownMenuRadioItem value="24h">
            Last 24 hours
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="7d">Last 7 days</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="30d">
            Last 30 days
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem checked={bots} onCheckedChange={setBots}>
            Show bots
          </DropdownMenuCheckboxItem>
          <DropdownMenuItem>
            <MoonIcon aria-hidden="true" />
            Dark mode
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon aria-hidden="true" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// What pilota could use on a phone: the header's controls in one menu.
export const Options = meta.story({
  args: { side: "bottom", align: "start" },
  argTypes: { side: SIDES, align: ALIGN },
  // In the middle, so there is room on every side.
  parameters: {
    ...note(
      `All kinds of items in one menu: a period to pick, an option to turn on, and actions. This is how a page's controls could fit on a phone.`
    ),
    layout: "centered",
    ...controls("side", "align"),
  },
  render: ({ side, align }) => <PageMenu side={side} align={align} />,
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole("button", { name: "Options" })

    await userEvent.click(trigger)
    await body.findByRole("menu")
    const week = body.getByRole("menuitemradio", { name: "Last 7 days" })
    const month = body.getByRole("menuitemradio", { name: "Last 30 days" })
    await expect(week).toHaveAttribute("aria-checked", "true")
    await userEvent.click(month)
    await waitFor(() => expect(month).toHaveAttribute("aria-checked", "true"))

    // Escape closes it and gives focus back to the button.
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(body.queryByRole("menu")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

// Open, so the menu itself is checked for accessibility in both themes.
export const Open = meta.story({
  render: () => <PageMenu defaultOpen />,
  tags: ["!autodocs"],
})

// Actions from a button with a word, with shortcuts and one that deletes.
export const Actions = meta.story({
  render: () => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Report
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuItem>
          <DownloadIcon aria-hidden="true" />
          Export
          <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LinkIcon aria-hidden="true" />
          Copy link
        </DropdownMenuItem>
        <DropdownMenuItem disabled>Compare</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  tags: ["!autodocs"],
})
