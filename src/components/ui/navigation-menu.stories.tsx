import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu"

const meta = preview.meta({
  title: "Components/Navigation menu",
  component: NavigationMenu,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** the header of a website, with three to six sections.
- **Not for** an app, where people move between views all day. Use a [sidebar](?path=/docs/components-sidebar--docs).
- **Not for** actions, such as sign out. Use a [dropdown menu](?path=/docs/components-dropdown-menu--docs).

## How to use it

- **Use plain links when you can.** Add a panel only for a section with several pages worth jumping to.
- **Link to the section's own page inside the panel,** such as "All posts". A \`NavigationMenuTrigger\` only opens the panel, so it isn't a link itself.
- **Mark the current page** with \`active\`, which draws the orange line.
- **Name links after what people find,** in one or two words.
- **For a router's link, use \`render\`** on \`NavigationMenuLink\`.

## Accessibility

Give it an \`aria-label\`, such as "Main". The current page gets \`aria-current="page"\`. A panel opens on hover or on a press, and with Enter. Tab goes through its links and on to the next one, and Escape closes it.
`,
    docs: {
      description: {
        component: `A website's main links in a row. Some can open a panel with more links.`,
      },
    },
  },
})

function Main({ defaultValue }: { defaultValue?: string }) {
  return (
    <NavigationMenu aria-label="Main" defaultValue={defaultValue}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#work" active>
            Work
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem value="writing">
          <NavigationMenuTrigger>Writing</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-56">
              <li>
                <NavigationMenuLink href="#blog">All posts</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#design">
                  Design systems
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#newsletter">
                  Newsletter
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export const Default = meta.story({
  parameters: note(
    `"Work" is the current page. Open "Writing" to see its panel.`
  ),
  render: () => <Main />,
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole("button", { name: "Writing" })
    await expect(canvas.getByRole("link", { name: "Work" })).toHaveAttribute(
      "aria-current",
      "page"
    )

    // Enter opens the panel, and Escape closes it.
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    await body.findByRole("link", { name: "Newsletter" })
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        body.queryByRole("link", { name: "Newsletter" })
      ).not.toBeInTheDocument()
    )
  },
})

// Open, so the panel itself is checked for accessibility in both themes. Tab
// goes through the panel and then on to the next link.
export const Open = meta.story({
  render: () => <Main defaultValue="writing" />,
  tags: ["!autodocs"],
  parameters: {
    a11y: {
      // Base UI's hidden focus guards catch Tab and pass focus on, so they have
      // to be focusable. The play function checks that Tab never stops on one.
      context: { exclude: ["[data-base-ui-focus-guard]"] },
    },
  },
  play: async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await body.findByRole("link", { name: "All posts" })
    canvas.getByRole("button", { name: "Writing" }).focus()
    for (const name of ["All posts", "Design systems", "Newsletter", "About"]) {
      await userEvent.tab()
      await waitFor(() =>
        expect(body.getByRole("link", { name })).toHaveFocus()
      )
    }
  },
})
