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
import { ALIGN, SIDES, controls } from "@/docs/controls"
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
      docs: {
        description: {
          component: `A list of actions or options that opens from a button.

- Use it for actions, such as export or sign out. To pick one value in a form, use a select.
- The button needs a name. For an icon button, use \`aria-label\`.
- The menu is as wide as its button, and at least 128px. From an icon button, give \`DropdownMenuContent\` a width, such as \`w-48\`, and \`align="end"\` at the right edge of the page.
- Put \`DropdownMenuLabel\` inside a \`DropdownMenuGroup\` or \`DropdownMenuRadioGroup\`, which it names.
- \`variant="destructive"\` is for an action that deletes something. Put it last, after a separator, and ask first with an alert dialog.
- Arrow keys move, typing a letter jumps, Enter chooses and Escape closes.`,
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
  parameters: { layout: "centered", ...controls("side", "align") },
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
