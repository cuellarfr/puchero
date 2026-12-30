import { MoreHorizontal } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text } from "@/docs/controls"
import { Button } from "./button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"

const meta = preview
  .type<{ args: { title?: string; description?: string } }>()
  .meta({
    title: "Components/Card",
    component: Card,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** the parts of a dashboard, where each one answers one question.
- **Not for** every part of a page. A heading and some space are often enough.
- **Not for** key numbers in a row. Use a [stat strip](?path=/docs/components-stat-strip--docs).
- **Don't put a card in a card.** Use a heading or a [separator](?path=/docs/components-separator--docs) inside.

## How to use it

- **Leave it without a box.** The default, \`variant="plain"\`, lines up with the page around it. No line separates plain cards, so leave more space between them, such as \`gap-8\`.
- **Use \`variant="box"\` for what stands apart,** such as a sign-in form.
- **Put one small button in \`CardAction\`,** at the top right. More than one goes in a [dropdown menu](?path=/docs/components-dropdown-menu--docs).
- **Use \`size="sm"\` for tighter spacing,** and one size for all the cards in a grid.
- **Let the title name the topic,** and use the description for the period or the unit.

## Accessibility

\`CardTitle\` is a \`<div>\`, so put a real heading inside: \`<CardTitle><h2>Visitors</h2></CardTitle>\`. Screen readers can then jump from card to card.
`,
      docs: {
        description: {
          component: `Groups one topic: a title, what goes with it, and sometimes an action.`,
        },
      },
    },
    decorators: [
      (Story) => (
        <div className="w-80">
          <Story />
        </div>
      ),
    ],
  })

// The plain card, with no box.
export const Default = meta.story({
  args: {
    variant: "plain",
    size: "default",
    title: "Visitors",
    description: "Last 7 days",
  },
  argTypes: {
    variant: oneOf("plain", "box"),
    size: oneOf("default", "sm"),
    title: text,
    description: text,
  },
  parameters: {
    ...controls("variant", "size", "title", "description"),
    ...note(
      `A plain card with every part: header, action, content and footer. The controls add the box.`
    ),
  },
  render: ({ variant, size, title, description }) => (
    <Card variant={variant} size={size}>
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-xs" aria-label="More options">
            <MoreHorizontal aria-hidden="true" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">1,284</p>
      </CardContent>
      <CardFooter>
        <p className="text-muted-foreground">Up 12% on the week before</p>
      </CardFooter>
    </Card>
  ),
})

export const Small = meta.story({
  parameters: note(`Tighter spacing, for a grid of small facts.`),
  render: () => (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2>Bounce rate</h2>
        </CardTitle>
        <CardDescription>Visits with one page</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xl font-semibold tabular-nums">41%</p>
      </CardContent>
    </Card>
  ),
})

export const WithAction = meta.story({
  parameters: note(
    `A button with a word at the top right, for the one thing people do most with this card.`
  ),
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Top pages</h2>
        </CardTitle>
        <CardDescription>By number of visits</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            View all
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>/blog/design-systems</p>
      </CardContent>
    </Card>
  ),
})

// With a line around it, for something that stands apart from the page.
export const Box = meta.story({
  parameters: note(
    `With a line around it, for something that stands apart from the page.`
  ),
  render: () => (
    <Card variant="box">
      <CardHeader>
        <CardTitle>
          <h2>Sign in</h2>
        </CardTitle>
        <CardDescription>To see your own sites.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button>Sign in</Button>
      </CardFooter>
    </Card>
  ),
})
