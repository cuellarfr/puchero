import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        // puchero: no grey fill, and a stronger focus glow, like the input.
        // puchero: an error keeps the orange focus ring, and its border is the full red in dark too.
        "flex field-sizing-content min-h-16 w-full resize-none rounded-md border border-input bg-transparent px-2 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-ring md:text-xs/relaxed dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
