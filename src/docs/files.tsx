/* Files from the root of the repo, shown on the Get started pages. */
import * as React from "react"
import { Markdown, Unstyled } from "@storybook/addon-docs/blocks"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "cn"

import changelog from "../../CHANGELOG.md?raw"
import design from "../../DESIGN.md?raw"
import { version } from "../../package.json"

/* Markdown with VERSION replaced by the latest released version. */
export function WithVersion({ children }: { children: string }) {
  return <Markdown>{children.replaceAll("VERSION", `v${version}`)}</Markdown>
}

/* Copies text, and says whether it worked. Some browsers refuse the clipboard
   to a page inside another one, as Storybook's are. The older way, copying a
   selected field, still works there. */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const focused = document.activeElement
    const field = document.createElement("textarea")
    field.value = text
    field.style.position = "fixed"
    field.style.opacity = "0"
    document.body.append(field)
    field.select()
    const copied = document.execCommand("copy")
    field.remove()
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true })
    return copied
  }
}

/* Opens DESIGN.md on its own, or copies it. */
export function DesignActions() {
  const [result, setResult] = React.useState<"copied" | "failed">()
  React.useEffect(() => {
    if (result !== "copied") return
    const timeout = setTimeout(() => setResult(undefined), 3000)
    return () => clearTimeout(timeout)
  }, [result])

  return (
    <Unstyled>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <Button
          className="min-w-28"
          onClick={async () =>
            setResult((await copy(design)) ? "copied" : "failed")
          }
        >
          {result === "copied" ? "Copied" : "Copy the file"}
        </Button>
        <a
          href="files/DESIGN.md"
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Open the file
        </a>
        <span role="status" className="text-xs text-muted-foreground">
          {result === "copied" && <span className="sr-only">Copied</span>}
          {result === "failed" &&
            "Your browser didn't allow it. Open the file and copy it there."}
        </span>
      </div>
    </Unstyled>
  )
}

/* The text of DESIGN.md, then the block of values from its top. It's shown as
   plain text: Storybook's color for numbers in YAML is too pale in light. */
export function DesignText() {
  const [, values, text] = design.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!
  return (
    <Markdown>
      {`${text.replace(/^# .*$/m, "")}\n## Values\n\n\`\`\`text\n${values}\n\`\`\``}
    </Markdown>
  )
}

// Changes waiting for the next version: one file each, with a few lines about
// the version at the top.
const waiting = Object.entries(
  import.meta.glob<string>("../../.changeset/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  })
)
  .filter(([path]) => !path.endsWith("README.md"))
  .map(([, text]) => text.replace(/^---\n[\s\S]*?\n---\n/, "").trim())

export function Changelog() {
  const released = changelog
    .replace(/^# .*$/m, "")
    // Changesets puts a commit's number before each change.
    .replace(/^- [0-9a-f]{7,}: (- )?/gm, "- ")
    .replace(/^ {2}- /gm, "- ")
  const next = waiting.map((text) => `- ${text.replaceAll("\n", "\n  ")}`)
  return (
    <Markdown>
      {(next.length ? `## Not released yet\n\n${next.join("\n")}\n` : "") +
        released}
    </Markdown>
  )
}
