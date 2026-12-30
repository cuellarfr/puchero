import preview from "../../../.storybook/preview"
import { Detail, DetailList } from "./detail-list"

const meta = preview.meta({
  title: "Components/Detail list",
  component: DetailList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `puchero's own component: facts about one thing, each with a label, such as a visit's page, source and device.

- Each \`Detail\` has a \`label\`, and its value as children. A value can hold a link.
- The label column is as wide as the longest label, up to 40%. Long values wrap.
- Leave out a pair with no value, or write "Unknown". Don't leave the value empty.
- For several things with the same facts, use a table. For key numbers, use a stat strip.
- It's a \`<dl>\`, so put only \`Detail\` inside.`,
      },
    },
  },
})

export const Default = meta.story({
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
  render: () => (
    <DetailList className="w-60">
      <Detail label="Page they came from">
        https://example.com/a-very-long-address-with-no-spaces-in-it
      </Detail>
      <Detail label="Device">Phone</Detail>
    </DetailList>
  ),
})
