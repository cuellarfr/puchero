import preview from "../../../.storybook/preview"
import { note } from "@/docs/controls"
import { Detail, DetailList } from "./detail-list"

const meta = preview.meta({
  title: "Components/Detail list",
  component: DetailList,
  tags: ["autodocs"],
  parameters: {
    usage: `
## When to use it

- **Good for** the detail of one item, in a [sheet](?path=/docs/components-sheet--docs), a [drawer](?path=/docs/components-drawer--docs) or a page.
- **Not for** several items with the same facts. A [table](?path=/docs/components-table--docs) lets people compare them.
- **Not for** key numbers. Use a [stat strip](?path=/docs/components-stat-strip--docs).
- **Not for** values people edit. Use a [field](?path=/docs/components-field--docs) for each one.

## How to use it

- **Put each fact in a \`Detail\`,** with a \`label\` and the value inside. The value can hold a link.
- **Keep labels to one or two words.** Their column is as wide as the longest one, up to 40%.
- **Put what people look for first,** and keep the same order for every item.
- **Say when something is missing:** leave the pair out, or write "Unknown". An empty value looks like a mistake.

## Accessibility

It's a \`<dl>\`, so screen readers read each value with its label. Put only \`Detail\` inside.
`,
    docs: {
      description: {
        component: `puchero's own component. It lists facts about one thing, each with a label, such as a visit's page, source and device.`,
      },
    },
  },
})

export const Default = meta.story({
  parameters: note(
    `One visit. Values can hold a link, and numbers use \`tabular-nums\`.`
  ),
  render: () => (
    <DetailList className="w-96 max-w-full">
      <Detail label="Page">/blog/design-systems</Detail>
      <Detail label="Source">Newsletter</Detail>
      <Detail label="Place">
        Lyon, France{" "}
        <a
          href="#map"
          className="ml-2 text-link underline decoration-link-underline underline-offset-3 hover:decoration-marker hover:decoration-2"
        >
          Show on a map
        </a>
      </Detail>
      <Detail label="Time on page">
        <span className="tabular-nums">3:52</span>
      </Detail>
    </DetailList>
  ),
})

// Long labels and values in a narrow space: both wrap.
export const Narrow = meta.story({
  parameters: note(
    `In a small space, long labels and long addresses wrap, and nothing is cut off.`
  ),
  render: () => (
    <DetailList className="w-60">
      <Detail label="Page they came from">
        https://example.com/a-very-long-address-with-no-spaces-in-it
      </Detail>
      <Detail label="Device">Phone</Detail>
    </DetailList>
  ),
})
