/* Files from the root of the repo, shown on the Get started pages. */
import * as React from "react"
import { Markdown, Unstyled } from "@storybook/addon-docs/blocks"

import { Button, buttonVariants } from "@/components/ui/button"
import { copy } from "./copy"
import { cn } from "cn"

import changelog from "../../CHANGELOG.md?raw"
import design from "../../DESIGN.md?raw"
import { version } from "../../package.json"

/* Markdown with VERSION replaced by the latest released version. */
export function WithVersion({ children }: { children: string }) {
  return <Markdown>{children.replaceAll("VERSION", `v${version}`)}</Markdown>
}

/* Copies DESIGN.md, and says for three seconds that it worked. */
function useCopyDesign() {
  const [result, setResult] = React.useState<"copied" | "failed">()
  React.useEffect(() => {
    if (result !== "copied") return
    const timeout = setTimeout(() => setResult(undefined), 3000)
    return () => clearTimeout(timeout)
  }, [result])
  const copyDesign = async () =>
    setResult((await copy(design)) ? "copied" : "failed")
  return [result, copyDesign] as const
}

/* Copies DESIGN.md, downloads it, or opens it on its own. */
export function DesignActions() {
  const [result, copyDesign] = useCopyDesign()

  return (
    <Unstyled>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <Button className="min-w-28" onClick={copyDesign}>
          {result === "copied" ? "Copied" : "Copy the file"}
        </Button>
        <a
          href="files/DESIGN.md"
          download="DESIGN.md"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Download
        </a>
        <a
          href="files/DESIGN.md"
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "ghost" }))}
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

/* DESIGN.md as it is, in a box that scrolls, with a copy button in the corner
   like Storybook's own code boxes. The box takes the focus, so the arrow keys
   can scroll it. */
export function DesignFile() {
  const [result, copyDesign] = useCopyDesign()

  return (
    <Unstyled>
      <div className="relative my-4 rounded-md border">
        <pre
          role="region"
          aria-label="The text of DESIGN.md"
          tabIndex={0}
          className="max-h-[36rem] overflow-auto rounded-md p-4 font-mono text-xs whitespace-pre-wrap"
        >
          {design}
        </pre>
        <button
          type="button"
          onClick={copyDesign}
          className="absolute right-0 bottom-0 rounded-md border-t border-l bg-background px-2.5 py-1 text-xs font-semibold hover:bg-muted"
        >
          {result === "copied"
            ? "Copied"
            : result === "failed"
              ? "Couldn't copy"
              : "Copy"}
        </button>
        <span role="status" className="sr-only">
          {result === "copied" && "Copied"}
          {result === "failed" && "Couldn't copy"}
        </span>
      </div>
    </Unstyled>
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
