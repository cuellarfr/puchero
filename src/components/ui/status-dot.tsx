import * as React from "react"
import { cn } from "cn"

const COLORS = {
  success: "bg-success",
  destructive: "bg-destructive",
  // An empty ring, so "off" is easy to see without color.
  off: "border-2 border-muted-foreground",
}

// puchero's own: a small dot with a few words. The words say what the dot
// means, so screen readers skip the dot.
export function StatusDot({
  status = "success",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { status?: keyof typeof COLORS }) {
  return (
    <span
      data-slot="status-dot"
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("size-2 shrink-0 rounded-full", COLORS[status])}
      />
      {children}
    </span>
  )
}
