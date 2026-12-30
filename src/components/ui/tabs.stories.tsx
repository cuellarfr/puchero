import { expect, userEvent } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf } from "@/docs/controls"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

const meta = preview.type<{ args: { variant?: "default" | "line" } }>().meta({
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** two to five views that people don't need to see together, such as Pages and Sources.
- **Not for** views people compare. Put them side by side or one under the other.
- **Not for** steps that go in order.
- **Not for** going to other pages. Use a [sidebar](?path=/docs/components-sidebar--docs) or a [navigation menu](?path=/docs/components-navigation-menu--docs).
- To show several parts of one text, use an [accordion](?path=/docs/components-accordion--docs).

## How to use it

- **Name each tab in one or two words,** and make the names the same kind of thing.
- **Put the most used first,** and open it with \`defaultValue\`.
- **Pick a look for the \`TabsList\`:** \`variant="line"\` draws a line under the current tab and suits a page header. The default draws a filled pill and suits a small area.
- **Leave out the panels** when tabs change something elsewhere, such as the period of a report. Read the choice with \`onValueChange\`.

## Accessibility

Give \`TabsList\` an \`aria-label\`, such as "Period". Tab moves to the list, and the arrow keys move between the tabs.
`,
    docs: {
      description: {
        component: `Switches between views of the same thing, one at a time.`,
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
  parameters: {
    ...controls("variant", "orientation"),
    ...note(
      `How pilota uses it: tabs with no panels, to change the period. The controls show the filled look and a column.`
    ),
  },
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
  parameters: note(`The filled look, with a panel for each tab.`),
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
