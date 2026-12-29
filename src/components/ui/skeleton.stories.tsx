import preview from "../../../.storybook/preview"
import { Skeleton } from "./skeleton"

const meta = preview.meta({
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A grey placeholder in the shape of content that's still loading.

- Size it with Tailwind classes, close to the content it stands for, so the page doesn't jump when the content arrives.
- It says nothing to screen readers. Pair it with a \`Spinner\` or \`aria-busy="true"\` on the region if the wait matters.`,
      },
    },
  },
})

export const Default = meta.story({
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  ),
})
