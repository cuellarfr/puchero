import { ChartNoAxesColumn } from "lucide-react"

import preview from "../../../.storybook/preview"
import { controls, text } from "@/docs/controls"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty"

const meta = preview
  .type<{ args: { title?: string; description?: string } }>()
  .meta({
    title: "Components/Empty",
    component: Empty,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `What to show when a list or chart has nothing in it yet.

- Say what's missing and, if you can, what will fill it.
- \`EmptyMedia variant="icon"\` puts an icon above the title. The icon is decoration: add \`aria-hidden="true"\`.
- Leave out \`EmptyMedia\` for a quieter, text-only version.`,
        },
      },
    },
  })

export const WithIcon = meta.story({
  args: {
    title: "No visits yet",
    description:
      "Visits appear here a few minutes after someone opens the site.",
  },
  argTypes: { title: text, description: text },
  parameters: controls("title", "description"),
  render: ({ title, description }) => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartNoAxesColumn aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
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
