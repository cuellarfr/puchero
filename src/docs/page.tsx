import {
  Controls,
  Description,
  Markdown,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks"

/**
 * Every component's docs page: what it is, a live example with its controls,
 * how to use it, then the other stories, each with its own note.
 *
 * A component's stories file fills it in, under `parameters`:
 * `docs.description.component` is what it is, `usage` is when and how to use it
 * (in Markdown), and each story's `note()` says what it shows.
 */
export function ComponentPage() {
  const { preparedMeta } = useOf("meta", ["meta"])
  const usage: unknown = preparedMeta.parameters.usage

  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Primary />
      <Description of="story" />
      <Controls />
      {typeof usage === "string" && <Markdown>{usage}</Markdown>}
      <Stories title="More examples" includePrimary={false} />
    </>
  )
}
