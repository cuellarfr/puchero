import * as React from "react"
import { cn } from "cn"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export type SortDirection = "asc" | "desc" | "none"
const ICONS = { asc: ArrowUp, desc: ArrowDown, none: ChevronsUpDown }

// What aria-sort on the heading cell expects.
export const ARIA_SORT = {
  asc: "ascending",
  desc: "descending",
  none: "none",
} as const

export function SortButton({
  direction,
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { direction: SortDirection }) {
  const Icon = ICONS[direction]
  return (
    <Button
      variant="ghost"
      size="xs"
      className={cn("font-normal", className)}
      {...props}
    >
      {children}
      <Icon data-icon="inline-end" aria-hidden="true" />
    </Button>
  )
}
