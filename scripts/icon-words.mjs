// Saves Lucide's search words ("delete" for Trash) for the Icons page. They
// aren't in lucide-react, and the package that has them is 61 MB, so this
// downloads its one small file. Run `npm run icons` after updating
// lucide-react. An icon with no words here is still found by its name.

import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const { version } = JSON.parse(
  readFileSync(join(root, "node_modules/lucide-react/package.json"), "utf8")
)
const address = `https://unpkg.com/lucide-static@${version}/tags.json`
const response = await fetch(address)
if (!response.ok) throw new Error(`${address}: ${response.status}`)

// arrow-up in the file is ArrowUp in lucide-react.
const pascal = (name) =>
  name.replace(/(^|-)(\w)/g, (_, dash, letter) => letter.toUpperCase())

const words = {}
for (const [name, tags] of Object.entries(await response.json()))
  if (tags.length) words[pascal(name)] = tags.join(" ").toLowerCase()

writeFileSync(
  join(root, "src/docs/icon-words.json"),
  JSON.stringify(words, null, 2) + "\n"
)
console.log(
  `icon-words.json: ${Object.keys(words).length} icons, Lucide ${version}.`
)
