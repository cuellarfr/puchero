/*
 * Draws the PNG icons in public/ from public/favicon.svg, for browsers and
 * devices that don't take an SVG. Run `npm run favicons` after changing it.
 */
import { readFile } from "node:fs/promises"
import { chromium } from "playwright"

const circle = await readFile("public/favicon.svg", "utf8")
// Phones and macOS cut the icon into their own shape, so these are ink to the
// edges.
const full = circle
  .replace("circle{", "rect{")
  .replace('<circle cx="16" cy="16" r="16"/>', '<rect width="32" height="32"/>')
if (full.includes('<circle cx="16"')) throw new Error("favicon.svg has changed")

const ICONS = [
  ["icon-192.png", 192, circle],
  ["icon-512.png", 512, circle],
  ["icon-maskable-512.png", 512, full],
  ["apple-touch-icon.png", 180, full],
]

const browser = await chromium.launch()
const page = await browser.newPage({ colorScheme: "light" })
for (const [name, size, svg] of ICONS) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(
    `<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`
  )
  await page.screenshot({ path: `public/${name}`, omitBackground: true })
  console.log(`public/${name}`)
}
await browser.close()
