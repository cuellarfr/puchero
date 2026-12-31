import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      // puchero: an outline in high contrast mode, which drops the grey fill.
      className={cn(
        "animate-pulse rounded-md bg-muted forced-colors:outline-1 forced-colors:outline-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
