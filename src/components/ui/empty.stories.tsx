import { ChartNoAxesColumn } from "lucide-react"

import preview from "../../../.storybook/preview"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty"

const meta = preview.meta({
  title: "Components/Empty",
  component: Empty,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `What to show when a list or chart has nothing in it yet.

- Say what's missing and, if you can, what will fill it.
- \`EmptyMedia variant="icon"\` puts an icon in a small tile above the title. The icon is decoration: add \`aria-hidden="true"\`.
- Leave out \`EmptyMedia\` for a quieter, text-only version.`,
      },
    },
  },
})

export const WithIcon = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartNoAxesColumn aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No visits yet</EmptyTitle>
        <EmptyDescription>
          Visits appear here a few minutes after someone opens the site.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})

export const WithoutIcon = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No visits in this period</EmptyTitle>
        <EmptyDescription>Pick a longer period to see more.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})
