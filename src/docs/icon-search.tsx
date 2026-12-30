/* The search on the Icons page, over every icon in Lucide. */
import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { icons, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { copy } from "./copy"
import words from "./icon-words.json"

type Name = keyof typeof icons

// ArrowUp and arrow-up both become ["arrow", "up"].
const split = (text: string) =>
  text
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean)

const ALL = (Object.keys(icons) as Name[]).map((name) => ({
  name,
  own: split(name),
  meaning: split((words as Record<string, string>)[name] ?? ""),
}))

// Shown before a search.
const COMMON: Name[] = [
  ...(["ArrowUp", "ArrowDown", "ArrowRight", "ChevronsUpDown"] as const),
  ...(["Plus", "X", "RefreshCw", "Search"] as const),
  ...(["Settings", "User", "Globe", "Eye"] as const),
]
const FIRST = 48

// How well an icon fits one word: the lower the better, null if it doesn't.
function fit({ own, meaning }: (typeof ALL)[number], word: string) {
  if (own.includes(word)) return 0
  if (own.some((w) => w.startsWith(word))) return 1
  if (meaning.includes(word)) return 2
  if (meaning.some((w) => w.startsWith(word))) return 3
  if (own.join("").includes(word)) return 4
  return null
}

function search(query: string): Name[] {
  const wanted = split(query)
  return ALL.flatMap((icon) => {
    const fits = wanted.map((word) => fit(icon, word))
    if (fits.includes(null)) return []
    // Among equals, the plainest name first: Trash before TrashOff.
    const total = fits.reduce<number>((sum, n) => sum + (n ?? 0), 0)
    return { name: icon.name, score: total * 10 + icon.own.length }
  })
    .sort((a, b) => a.score - b.score || a.name.localeCompare(b.name))
    .map(({ name }) => name)
}

export function IconSearch() {
  const [query, setQuery] = React.useState("")
  const [showAll, setShowAll] = React.useState(false)
  const [message, setMessage] = React.useState("")

  const text = query.trim()
  const found = React.useMemo(() => (text ? search(text) : COMMON), [text])
  const shown = showAll ? found : found.slice(0, FIRST)
  const count = text
    ? `${found.length} ${found.length === 1 ? "icon" : "icons"} for “${text}”`
    : `Some common ones, of ${ALL.length.toLocaleString("en")}`

  return (
    <Unstyled>
      <div className="my-4 flex flex-col gap-3 text-foreground">
        <InputGroup className="sm:max-w-80">
          <InputGroupAddon>
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search icons"
            placeholder="Search icons"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setShowAll(false)
              setMessage("")
            }}
          />
        </InputGroup>
        <p role="status" className="text-xs text-muted-foreground">
          {message || count}
        </p>
        {found.length === 0 ? (
          <p className="text-xs">Try a simpler word, in English.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {shown.map((name) => {
              const Icon = icons[name]
              const line = `import { ${name} } from "lucide-react"`
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-label={`${name}, copy its import`}
                    className="flex size-full flex-col items-center gap-2 rounded-lg border border-border p-3 outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
                    onClick={async () =>
                      setMessage(
                        (await copy(line))
                          ? `Copied: ${line}`
                          : `Your browser didn't allow it. The line is: ${line}`
                      )
                    }
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    {/* A long name breaks between its words. */}
                    <code className="text-xs text-muted-foreground">
                      {name.split(/(?=[A-Z])/).map((part, i) => (
                        <React.Fragment key={i}>
                          <wbr />
                          {part}
                        </React.Fragment>
                      ))}
                    </code>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        {shown.length < found.length && (
          <Button
            variant="outline"
            className="self-start"
            onClick={() => setShowAll(true)}
          >
            Show all {found.length}
          </Button>
        )}
      </div>
    </Unstyled>
  )
}
