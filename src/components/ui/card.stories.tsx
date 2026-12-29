import { MoreHorizontal } from "lucide-react"

import preview from "../../../.storybook/preview"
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

const meta = preview.meta({
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A surface that groups one topic: a header with title, description and an optional action, then content and an optional footer.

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

export const Default = meta.story({
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Visitors</h2>
        </CardTitle>
        <CardDescription>Last 7 days</CardDescription>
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
