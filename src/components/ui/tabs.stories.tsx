import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf } from "@/docs/controls"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

const meta = preview.type<{ args: { variant?: "default" | "line" } }>().meta({
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Switches between views of the same thing.

- \`TabsList variant="line"\` draws an underline under the active tab; the default draws a filled pill.
- Tabs can work without panels, as a switch whose value you read with \`onValueChange\`, for example to change a period.
- Arrow keys move between tabs, as screen reader users expect.`,
      },
    },
  },
})

// The way pilota uses it: the line variant, with no panels.
export const Line = meta.story({
  args: { variant: "line", orientation: "horizontal" },
  argTypes: {
    variant: oneOf("default", "line"),
    orientation: oneOf("horizontal", "vertical"),
  },
  parameters: controls("variant", "orientation"),
  render: ({ variant, orientation }) => (
    <Tabs defaultValue="7d" orientation={orientation}>
      <TabsList variant={variant} aria-label="Period">
        <TabsTrigger value="today">Today</TabsTrigger>
        <TabsTrigger value="7d">7 days</TabsTrigger>
        <TabsTrigger value="30d">30 days</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const today = canvas.getByRole("tab", { name: "Today" })
    const week = canvas.getByRole("tab", { name: "7 days" })
    await expect(week).toHaveAttribute("aria-selected", "true")

    // A click selects the tab.
    await userEvent.click(today)
    await expect(today).toHaveAttribute("aria-selected", "true")
    await expect(week).toHaveAttribute("aria-selected", "false")

    // The right arrow key moves to the next tab.
    await userEvent.keyboard("{ArrowRight}")
    await expect(week).toHaveFocus()
  },
})

export const WithPanels = meta.story({
  render: () => (
    <Tabs defaultValue="pages" className="w-80">
      <TabsList>
        <TabsTrigger value="pages">Pages</TabsTrigger>
        <TabsTrigger value="sources">Sources</TabsTrigger>
      </TabsList>
      <TabsContent value="pages">The pages people visited.</TabsContent>
      <TabsContent value="sources">Where visitors came from.</TabsContent>
    </Tabs>
  ),
})
