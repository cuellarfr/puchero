import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  labels,
  ...props
}: SliderPrimitive.Root.Props & {
  // puchero: a name for each handle, for screen readers.
  labels?: string[]
}) {
  // puchero: one number means one handle. shadcn draws two.
  const values = value ?? defaultValue ?? min
  const count = Array.isArray(values) ? values.length : 1

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          // puchero: --input, because --muted is too pale to see.
          className="relative grow overflow-hidden rounded-md bg-input select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: count }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            getAriaLabel={labels && ((i) => labels[i])}
            // puchero: an ink handle, because orange marks what's current, and a
            // focus outline that follows the hidden <input> inside.
            className="relative block size-3 shrink-0 rounded-md border-2 border-foreground bg-background ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 has-focus-visible:border-ring has-focus-visible:ring-2"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
