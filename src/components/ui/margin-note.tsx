import * as React from "react"
import { cn } from "cn"

// puchero's own: a short remark in grey, with a line above. The layout
// around it decides whether it sits beside something or below it.
export function MarginNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="margin-note"
      className={cn(
        "border-t pt-2 text-xs text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground",
        className
      )}
      {...props}
    />
  )
}
