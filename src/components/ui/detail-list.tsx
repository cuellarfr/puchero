import * as React from "react"
import { cn } from "cn"

// puchero's own: labels and values, one pair per line. It's a <dl>, so screen
// readers read each label with its value. The label column is as wide as the
// longest label.
export function DetailList({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="detail-list"
      className={cn(
        "grid grid-cols-[fit-content(40%)_1fr] gap-x-6 text-xs",
        className
      )}
      {...props}
    />
  )
}

export function Detail({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { label: React.ReactNode }) {
  return (
    <div
      data-slot="detail"
      className={cn(
        "col-span-2 grid grid-cols-subgrid border-b py-1.5 last:border-b-0",
        className
      )}
      {...props}
    >
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 wrap-anywhere">{children}</dd>
    </div>
  )
}
