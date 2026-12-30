import * as React from "react"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

// puchero's own: one active filter, as a button that removes it. The whole
// chip is the button, so it's easy to hit, and its name has the words people
// see, so they can say them to voice control.
export function FilterChip({
  name,
  value,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "children" | "name" | "value" | "variant" | "size"
> & {
  name: string
  value: string
}) {
  return (
    <Button data-slot="filter-chip" variant="secondary" size="sm" {...props}>
      <span className="sr-only">Remove filter</span>{" "}
      <span className="text-muted-foreground">{name}</span> {value}
      <XIcon data-icon="inline-end" />
    </Button>
  )
}
