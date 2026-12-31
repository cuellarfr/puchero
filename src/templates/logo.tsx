/* The logos of puchero, pilota, fideo, titulares, skills and cuellar.fr. The Brand
   page explains them. */
import * as React from "react"
import {
  CookingPot,
  Glasses,
  LineSquiggle,
  PocketKnife,
  TextInitial,
} from "lucide-react"

/* pilota's own drawing, from its src/components/Logo.tsx: a circle with eight
   soft waves. */
function WavyCircle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 1.6C13.63 1.6 14.09 3.34 15.37 3.87C16.64 4.4 18.2 3.49 19.35 4.65C20.51 5.8 19.6 7.36 20.13 8.63C20.66 9.91 22.4 10.37 22.4 12C22.4 13.63 20.66 14.09 20.13 15.37C19.6 16.64 20.51 18.2 19.35 19.35C18.2 20.51 16.64 19.6 15.37 20.13C14.09 20.66 13.63 22.4 12 22.4C10.37 22.4 9.91 20.66 8.63 20.13C7.36 19.6 5.8 20.51 4.65 19.35C3.49 18.2 4.4 16.64 3.87 15.37C3.34 14.09 1.6 13.63 1.6 12C1.6 10.37 3.34 9.91 3.87 8.63C4.4 7.36 3.49 5.8 4.65 4.65C5.8 3.49 7.36 4.4 8.63 3.87C9.91 3.34 10.37 1.6 12 1.6Z" />
    </svg>
  )
}

// Not all the same width, so that they look the same size.
const DRAWINGS = {
  puchero: <CookingPot className="size-4.5" />,
  pilota: <WavyCircle className="size-5" />,
  fideo: <LineSquiggle className="size-5" />,
  titulares: <TextInitial className="size-5" />,
  skills: <PocketKnife className="size-4.75" />,
  "cuellar.fr": <Glasses className="size-5" />,
}
export type App = keyof typeof DRAWINGS

export function Mark({
  app,
  ...props
}: { app: App } & React.ComponentProps<"span">) {
  return (
    <span
      {...props}
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background"
    >
      {DRAWINGS[app]}
    </span>
  )
}

export function Logo({ app }: { app: App }) {
  return (
    <span className="flex items-center gap-2.5 font-heading text-lg leading-none font-extrabold">
      <Mark app={app} aria-hidden="true" />
      {app}
    </span>
  )
}
