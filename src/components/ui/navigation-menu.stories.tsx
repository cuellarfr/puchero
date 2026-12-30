import { expect, userEvent, waitFor, within } from "storybook/test"

import preview from "../../../.storybook/preview"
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
    docs: {
      description: {
        component: `A site's main links in a row, some with a panel of more links.

- It's for a website's header. In an app, use the sidebar.
- Give it an \`aria-label\`, such as "Main".
- \`active\` marks the current page, with an orange line and \`aria-current="page"\`.
- A \`NavigationMenuTrigger\` opens a panel on hover or press. It isn't a link itself, so the panel needs a link to the section's own page.
- For a router's link, use \`render\` on \`NavigationMenuLink\`.
- For a list of actions, use a dropdown menu.`,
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
