import * as React from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react"

// puchero: no next-themes. The colors are theme.css variables, which already
// follow data-theme, so Sonner doesn't need to know the theme.
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          // puchero: an ink line.
          "--normal-border": "var(--foreground)",
          "--border-radius": "var(--radius)",
          fontFamily: "var(--font-sans)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          // puchero: no shadow, text-xs, and a button and focus outline like ours.
          toast:
            "cn-toast text-xs! shadow-none! focus-visible:ring-2! focus-visible:ring-ring!",
          title: "font-medium!",
          description: "text-muted-foreground!",
          actionButton:
            "h-6! rounded-md! bg-primary! forced-color-adjust-none! px-2! text-xs! font-medium! text-primary-foreground! focus-visible:ring-2! focus-visible:ring-ring!",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
