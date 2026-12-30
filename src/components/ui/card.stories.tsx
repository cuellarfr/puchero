import { MoreHorizontal } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, oneOf, text } from "@/docs/controls"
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
      docs: {
        description: {
          component: `Groups one topic: a header with title, description and an optional action, then content and an optional footer.

- A card has no box by default (\`variant="plain"\`), and lines up with the page around it. Leave more space between plain cards, such as \`gap-8\`, because no line separates them.
- Use \`variant="box"\` when something needs to stand apart, such as a sign-in form.
- Use \`size="sm"\` for tighter padding, for example in a grid of stats.
- \`CardTitle\` is a \`<div>\`. Put a real heading inside it, such as \`<CardTitle><h2>Visitors</h2></CardTitle>\`, so screen readers can jump between cards.
- \`CardAction\` sits at the top right of the header: use it for one small button.`,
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
  parameters: controls("variant", "size", "title", "description"),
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
