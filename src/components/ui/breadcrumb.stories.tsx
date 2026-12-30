import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb"

const meta = preview.meta({
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** pages three or more levels deep, above all when people arrive from a search or a shared link.
- **Not for** two levels. One link back is enough.
- **Not for** steps in a process, or the pages someone has visited. It shows where a page sits, not how people got there.
- It doesn't replace the main menu. Use it with a [sidebar](?path=/docs/components-sidebar--docs) or a [navigation menu](?path=/docs/components-navigation-menu--docs).

## How to use it

- **Put it at the top,** above the page's title.
- **Use the same names** as the pages' own titles.
- **End with this page,** as a \`BreadcrumbPage\`. It isn't a link, because people are already there.
- **Put a \`BreadcrumbSeparator\` between the items,** not inside them.
- **For a router's link, use \`render\`,** such as \`<BreadcrumbLink render={<Link to="/sites" />}>\`.

## Accessibility

It's a \`<nav>\` named "breadcrumb", with a list inside. Screen readers skip the separators, and hear that the last item is the current page.
`,
    docs: {
      description: {
        component: `Links to the pages above this one, such as Sites, then cuellar.fr. It shows people where they are and takes them back up.`,
      },
    },
  },
})

export const Default = meta.story({
  parameters: note(
    `Two links and this page. Only the pages above are underlined.`
  ),
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#sites">Sites</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#site">cuellar.fr</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Newsletter</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})

// A long path, with the middle left out.
export const Shortened = meta.story({
  parameters: note(
    `For a long path, keep the first and the last, and leave out the middle. The dots aren't a button here. To open the hidden pages, put them in a [dropdown menu](?path=/docs/components-dropdown-menu--docs).`
  ),
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#sites">Sites</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Design systems</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})
