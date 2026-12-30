import * as React from "react"

import preview from "../../.storybook/preview"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Picture, type Scene } from "./picture"
import { SiteHeader } from "./site-header"

const meta = preview.meta({
  title: "Templates/Gallery",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    frame: 800,
    docs: {
      description: {
        component: `A page of pictures in a grid, with a filter. Press a picture to see it larger.`,
      },
    },
    usage: `
## When to use it

- For photos, drawings or projects, where the picture matters more than the words.
- For things people compare by their numbers, use a [table](?path=/docs/components-table--docs).

## How to use it

- **Give every picture the same shape,** so the rows stay even. Crop with \`object-cover\`.
- **Replace \`Picture\` with an \`<img>\`** with an \`alt\`, and \`loading="lazy"\` for those further down.
- **Keep the filter short,** and leave it out if there are fewer than ten pictures or so.
- **For projects,** make each tile a link to its page, with no dialog.
`,
  },
})

const PHOTOS: {
  title: string
  place: "Coast" | "Inland"
  year: number
  scene: Scene
  alt: string
}[] = [
  {
    title: "First swim",
    place: "Coast",
    year: 2025,
    scene: "sea",
    alt: "A blue sea under a yellow sun",
  },
  {
    title: "After the rain",
    place: "Inland",
    year: 2025,
    scene: "hills",
    alt: "Green hills under a low red sun",
  },
  {
    title: "Last bus home",
    place: "Inland",
    year: 2024,
    scene: "night",
    alt: "Dark purple hills under a pale moon",
  },
  {
    title: "Sand everywhere",
    place: "Coast",
    year: 2024,
    scene: "dunes",
    alt: "Yellow dunes under a pink sun",
  },
  {
    title: "Still water",
    place: "Inland",
    year: 2023,
    scene: "lake",
    alt: "A blue-green lake under a pale red sun",
  },
  {
    title: "Harvest",
    place: "Inland",
    year: 2023,
    scene: "field",
    alt: "A yellow field under a clear sky",
  },
]

const FILTERS = ["All", "Coast", "Inland"]

function Gallery() {
  const [filter, setFilter] = React.useState("All")
  const photos = PHOTOS.filter((p) => filter === "All" || p.place === filter)
  return (
    <div className="min-h-svh">
      <SiteHeader current="Photos" />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 pt-8 pb-16 md:px-7 md:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-4xl font-bold">Photos</h1>
            <p className="text-base text-muted-foreground">
              A few from the last three years.
            </p>
          </div>
          {/* Pressing the one that's on would leave none, so that's ignored. */}
          <ToggleGroup
            aria-label="Place"
            variant="outline"
            spacing={0}
            value={[filter]}
            onValueChange={([value]) => value && setFilter(value)}
          >
            {FILTERS.map((name) => (
              <ToggleGroupItem key={name} value={name}>
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <li key={photo.title}>
              <Dialog>
                <DialogTrigger className="group flex w-full cursor-pointer flex-col gap-2 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                  <Picture scene={photo.scene} alt={photo.alt} />
                  <span className="flex w-full justify-between gap-4 text-sm">
                    <span className="font-medium underline-offset-3 group-hover:underline">
                      {photo.title}
                    </span>
                    <span className="text-muted-foreground">{photo.year}</span>
                  </span>
                </DialogTrigger>
                <DialogContent className="sm:max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>{photo.title}</DialogTitle>
                    <DialogDescription>
                      {photo.place}, {photo.year}
                    </DialogDescription>
                  </DialogHeader>
                  <Picture scene={photo.scene} alt={photo.alt} />
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

export const Default = meta.story({
  render: () => <Gallery />,
})
