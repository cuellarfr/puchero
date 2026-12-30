import * as React from "react"
import {
  Activity,
  ChartNoAxesColumn,
  FileText,
  Globe,
  Settings,
} from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf } from "@/docs/controls"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./sidebar"

const meta = preview.meta({
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** an app with three or more views that people move between all day.
- **Not for** a website people read. Use a [navigation menu](?path=/docs/components-navigation-menu--docs).
- **Not for** two views. [Tabs](?path=/docs/components-tabs--docs) at the top take less room.
- **Not for** filters or detail on an item. Those belong in the page or in a [sheet](?path=/docs/components-sheet--docs).

## How to use it

- **Build it in this order:** \`SidebarProvider\` around everything, the menu in \`Sidebar\`, and the page in \`SidebarInset\`. \`SidebarInset\` is the page's \`<main>\`, so don't add another inside it.
- **Mark the current page** with \`isActive\`. For links, use \`render={<a href="…" />}\`.
- **Let it fold.** \`collapsible="icon"\` leaves a strip of icons. Give each \`SidebarMenuButton\` a \`tooltip\`, so the names still show.
- **Put a \`SidebarTrigger\` first in \`SidebarHeader\`.** When the menu folds, hide the mark and the name, and keep the button. ⌘B or Ctrl+B folds it too, and a cookie remembers it.
- **Add a second \`SidebarTrigger\` to the page header,** with \`md:hidden\`. Below 768px the menu becomes a sheet, and this button opens it.
- **Put a mark beside the app's name:** a 16px Lucide icon in a 24px ink square, one per app.
- **Use Inter for the name and the page title,** with \`text-base font-semibold\`. Give \`SidebarHeader\` the page header's height, so the two line up.

## Accessibility

Name the menu with \`role="navigation"\` and an \`aria-label\` on \`SidebarContent\`. The mark is \`aria-hidden\`, because the name is right beside it.
`,
    layout: "fullscreen",
    docs: {
      description: {
        component: `The app's side menu, with the page beside it. It keeps the main views one press away.`,
      },
      story: { inline: false, height: "420px" },
    },
  },
})

const ITEMS = [
  { title: "Overview", icon: ChartNoAxesColumn, active: true },
  { title: "Pages", icon: FileText },
  { title: "Sources", icon: Globe },
]

function Example({
  defaultOpen = true,
  side,
  variant,
  collapsible = "icon",
}: { defaultOpen?: boolean } & Pick<
  React.ComponentProps<typeof Sidebar>,
  "side" | "variant" | "collapsible"
>) {
  return (
    <SidebarProvider defaultOpen={defaultOpen} className="min-h-[420px]">
      <Sidebar side={side} variant={variant} collapsible={collapsible}>
        {/* As tall as the page header, so the name and the title line up. */}
        <SidebarHeader className="h-12 justify-center border-b border-transparent">
          <div className="flex items-center gap-2 px-1">
            <SidebarTrigger />
            {/* The app's mark. Folded, only the menu button fits. */}
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-md bg-foreground text-background group-data-[collapsible=icon]:hidden"
            >
              <Activity className="size-4" />
            </span>
            <span className="text-base font-semibold group-data-[collapsible=icon]:hidden">
              pilota
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent role="navigation" aria-label="Main">
          <SidebarGroup>
            <SidebarGroupLabel>Stats</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ITEMS.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={item.active}
                      render={<a href="#" />}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <Settings aria-hidden="true" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          {/* On a phone the menu is closed, so the page needs a button too. */}
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-base font-semibold">Overview</h1>
        </header>
        <div className="p-4 text-xs text-muted-foreground">
          The page goes here.
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

// The way pilota uses it: folds to icons, with tooltips. The test folds and
// unfolds it with the trigger.
export const CollapsesToIcons = meta.story({
  args: { side: "left", variant: "sidebar", collapsible: "icon" },
  argTypes: {
    side: oneOf("left", "right"),
    variant: oneOf("sidebar", "floating", "inset"),
    collapsible: oneOf("icon", "offcanvas", "none"),
  },
  parameters: {
    ...controls("side", "variant", "collapsible"),
    ...note(
      `How pilota uses it. Press the button at the top to fold it, then point at an icon to see its name.`
    ),
  },
  render: ({ side, variant, collapsible }) => (
    <Example side={side} variant={variant} collapsible={collapsible} />
  ),
  play: async ({ canvas, canvasElement }) => {
    const sidebar = canvasElement.querySelector<HTMLElement>(
      "[data-slot=sidebar][data-state]"
    )
    const trigger = canvas.getByRole("button", { name: "Toggle Sidebar" })
    await expect(canvas.getByRole("navigation", { name: "Main" })).toBeVisible()
    await expect(sidebar).toHaveAttribute("data-state", "expanded")

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "collapsed")
    )
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "expanded")
    )
  },
})

export const Collapsed = meta.story({
  parameters: note(
    `Folded from the start, with \`defaultOpen={false}\`. Use it when the page needs all the room, such as a wide table.`
  ),
  render: () => <Example defaultOpen={false} />,
})

// On a phone the menu is a sheet: the trigger opens it over the page.
export const OnPhone = meta.story({
  parameters: note(
    `Below 768px the menu opens over the page as a [sheet](?path=/docs/components-sheet--docs), and closes with its own button. This example needs a narrow screen: open it on its own to see it at phone width.`
  ),
  render: () => <Example />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, canvasElement }) => {
    // At phone width the menu is hidden until the trigger opens it as a sheet.
    const body = within(canvasElement.ownerDocument.body)
    await expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    const sheet = await body.findByRole("dialog")
    // It slides in, so wait until the menu is fully shown.
    const link = within(sheet).getByRole("link", { name: "Pages" })
    await waitFor(() => expect(link).toBeVisible())
    // The button inside the menu closes it.
    await userEvent.click(
      within(sheet).getByRole("button", { name: "Toggle Sidebar" })
    )
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    await body.findByRole("dialog")
  },
})
