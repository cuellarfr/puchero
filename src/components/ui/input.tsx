import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        // puchero: no grey fill, and a stronger focus glow (50%, not 30%).
        // puchero: an error keeps the orange focus ring, and its border is the full red in dark too.
        "h-7 w-full min-w-0 rounded-md border border-input bg-transparent px-2 py-0.5 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs/relaxed file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:ring-ring md:text-xs/relaxed dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  )
}

export { Input }
