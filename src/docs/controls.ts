/*
 * Short ways to set up a story's controls. preview.tsx hides every control
 * unless a story lists it, so none is shown that does nothing.
 *
 *   parameters: controls("variant", "disabled")
 *   argTypes: { variant: oneOf("default", "outline"), disabled: toggle }
 */
export const controls = (...names: string[]) => ({
  controls: { include: names },
})

/** What a story shows and when to pick it, for the component's docs page. */
export const note = (story: string) => ({
  docs: { description: { story } },
})

export const oneOf = (...options: string[]) => ({
  control: "select" as const,
  options,
})

export const toggle = { control: "boolean" as const }

export const text = { control: "text" as const }

export const number = (min: number, max: number, step = 1) => ({
  control: { type: "range" as const, min, max, step },
})

export const SIDES = oneOf("top", "right", "bottom", "left")
export const ALIGN = oneOf("start", "center", "end")
