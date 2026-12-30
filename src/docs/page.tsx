import * as React from "react"
import {
  Controls,
  Description,
  DocsContext,
  Markdown,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks"

import { DocsTheme } from "./theme-context"

/**
 * Each of a template's stories in a frame of its own, so that it fits that width and its menu
 * doesn't cover the docs page. Storybook can do this too (`inline: false`), but
 * its frame always starts in light and turns the docs page light with it.
 */
function TemplateFrames({ height }: { height: number }) {
  const stories = React.use(DocsContext).componentStories()
  const theme = React.use(DocsTheme)
  return stories.map((story) => {
    const src = `iframe.html?viewMode=story&id=${story.id}&globals=theme:${theme}`
    return (
      <React.Fragment key={story.id}>
        {stories.length > 1 && <h2>{story.name}</h2>}
        <Description of={story.moduleExport} />
        <iframe
          key={theme}
          src={src}
          title={`${story.title}: ${story.name}`}
          className="w-full rounded-lg border border-border"
          style={{ height }}
        />
        <p>
          <a href={src} target="_blank" rel="noreferrer">
            Open the full page
          </a>
          , or copy it from{" "}
          <code>{String(story.parameters.fileName).replace("./", "")}</code>.
        </p>
      </React.Fragment>
    )
  })
}

/**
 * Every component's docs page: what it is, a live example with its controls,
 * how to use it, then the other stories, each with its own note.
 *
 * A component's stories file fills it in, under `parameters`:
 * `docs.description.component` is what it is, `usage` is when and how to use it
 * (in Markdown), and each story's `note()` says what it shows. A template gives
 * `frame`, the height in pixels to show it at.
 */
export function ComponentPage() {
  const { preparedMeta } = useOf("meta", ["meta"])
  const { usage, frame }: { usage?: unknown; frame?: unknown } =
    preparedMeta.parameters

  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      {typeof frame === "number" ? (
        <TemplateFrames height={frame} />
      ) : (
        <>
          <Primary />
          <Description of="story" />
          <Controls />
        </>
      )}
      {typeof usage === "string" && <Markdown>{usage}</Markdown>}
      {typeof frame !== "number" && (
        <Stories title="More examples" includePrimary={false} />
      )}
    </>
  )
}
