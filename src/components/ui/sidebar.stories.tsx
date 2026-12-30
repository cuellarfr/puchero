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
import { controls, oneOf } from "@/docs/controls"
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
    layout: "fullscreen",
    docs: {
      description: {
        component: `The app's side menu, with the page beside it.

- Wrap the page in \`SidebarProvider\`, put the menu in \`Sidebar\` and the page in \`SidebarInset\`. \`SidebarInset\` is the page's \`<main>\`: don't add another inside it.
- \`collapsible="icon"\` folds it to a strip of icons; give each \`SidebarMenuButton\` a \`tooltip\` so the names still show.
- \`SidebarTrigger\` folds and unfolds it, and so does ⌘B or Ctrl+B. The state is kept in a cookie. Put it first in \`SidebarHeader\`: when the menu folds, hide the mark and the name, and keep the button.
- Below 768px wide it becomes a sheet, so put a second \`SidebarTrigger\` with \`md:hidden\` in the page header to open it.
- Name the menu for screen readers: \`role="navigation"\` and \`aria-label\` on \`SidebarContent\`.
- The app's name and the page title are sans: \`text-base font-semibold\`. To line them up, give \`SidebarHeader\` the page header's height, as in the example.
- Put a mark beside the name: a 16px Lucide icon in a 24px ink square, one per app. It's \`aria-hidden\` because the name is next to it.
- Use \`isActive\` on the current page's button; for links, use \`render={<a href="…" />}\`.`,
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
  parameters: controls("side", "variant", "collapsible"),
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
  render: () => <Example defaultOpen={false} />,
})

// On a phone the menu is a sheet: the trigger opens it over the page.
export const OnPhone = meta.story({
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
