// puchero's own: the bottom edge of a row's first cell, drawn as a bar.
// The cell needs className="relative". The number itself is in the row, so
// screen readers skip the bar.
export function TableBar({ value, max }: { value: number; max: number }) {
  const width = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <span
      data-slot="table-bar"
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-[3px] bg-foreground forced-colors:bg-[CanvasText]"
      style={{ width: `${width}%` }}
    />
  )
}
