import * as React from "react"
import { cn } from "cn"

// puchero's own: a short remark in serif italic, with a line above. The layout
// around it decides whether it sits beside something or below it.
export function MarginNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="margin-note"
      className={cn(
        "border-t pt-2 font-heading text-sm text-muted-foreground italic [&_strong]:font-normal [&_strong]:text-foreground [&_strong]:not-italic",
        className
      )}
      {...props}
    />
  )
}
