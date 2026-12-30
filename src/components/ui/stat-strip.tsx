import * as React from "react"
import { cn } from "cn"

// puchero's own: key numbers in one strip, with lines in place of cards. It's
// a <dl>, so screen readers read each label with its number. The columns
// follow the strip's own width, not the window's.
export function StatStrip({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <div data-slot="stat-strip" className="@container w-full">
      <dl
        className={cn(
          "grid grid-cols-2 border-t-2 border-b border-t-foreground border-b-border @xl:grid-cols-4",
          className
        )}
        {...props}
      />
    </div>
  )
}

export function Stat({
  label,
  value,
  comparison,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  comparison?: React.ReactNode
}) {
  return (
    <div
      data-slot="stat"
      className={cn(
        "py-3 pr-4 text-xs even:border-l even:pl-4 nth-[n+3]:border-t @xl:not-first:border-l @xl:not-first:pl-4 @xl:nth-[n+3]:border-t-0",
        className
      )}
      {...props}
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-sans text-3xl font-semibold tabular-nums">
        {value}
      </dd>
      {comparison && (
        <dd className="mt-1 text-muted-foreground tabular-nums">
          {comparison}
        </dd>
      )}
    </div>
  )
}
