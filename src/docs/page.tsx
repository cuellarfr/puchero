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
import {
  STORY_ARGS_UPDATED,
  STORY_FINISHED,
} from "storybook/internal/core-events"

import { cn } from "cn"

import { DocsTheme } from "./theme-context"

type Story = ReturnType<
  React.ContextType<typeof DocsContext>["componentStories"]
>[number]

/* The values picked in the controls, as they go in a story's address. */
function useArgsInAddress(story: Story) {
  const { channel, getStoryContext } = React.use(DocsContext)
  const [args, setArgs] = React.useState<Record<string, unknown>>(
    () => getStoryContext(story).args
  )
  React.useEffect(() => {
    const onArgs = (update: { storyId: string; args: typeof args }) => {
      if (update.storyId === story.id) setArgs(update.args)
    }
    channel.on(STORY_ARGS_UPDATED, onArgs)
    return () => channel.off(STORY_ARGS_UPDATED, onArgs)
  }, [channel, story.id])
  return Object.entries(args)
    .filter(([, value]) => typeof value === "string")
    .map(([name, value]) => `${name}:${value}`)
    .join(";")
}

/* Says when the story in a frame has run its test, if it has one. If Storybook
   doesn't report it, five seconds is enough. */
function useFinished(
  story: Story,
  iframe: React.RefObject<HTMLIFrameElement | null>
) {
  const { channel } = React.use(DocsContext)
  const [finished, setFinished] = React.useState(!story.playFunction)
  React.useEffect(() => {
    if (finished) return
    const before = document.activeElement
    const finish = () => {
      setFinished(true)
      // Give the focus back if the test took it.
      if (iframe.current && document.activeElement === iframe.current) {
        iframe.current.blur()
        if (before instanceof HTMLElement) before.focus({ preventScroll: true })
      }
    }
    const onFinished = ({ storyId }: { storyId: string }) => {
      if (storyId === story.id) finish()
    }
    const timeout = setTimeout(finish, 5000)
    channel.on(STORY_FINISHED, onFinished)
    // Runs as soon as it's finished, so neither can fire a second time.
    return () => {
      clearTimeout(timeout)
      channel.off(STORY_FINISHED, onFinished)
    }
  }, [channel, story.id, finished, iframe])
  return finished
}

function Frame({ story, src }: { story: Story; src: string }) {
  const iframe = React.useRef<HTMLIFrameElement>(null)
  const finished = useFinished(story, iframe)
  const size = {
    height: story.parameters.frame,
    maxWidth: story.parameters.frameWidth,
  }
  return (
    <div style={size}>
      <iframe
        ref={iframe}
        src={src}
        title={`${story.title}: ${story.name}`}
        // A test that presses a button takes the focus, and the browser scrolls
        // the docs page to it. It doesn't for something fixed.
        className={cn(
          "size-full rounded-lg border border-border",
          !finished && "pointer-events-none fixed top-0 left-0 opacity-0"
        )}
        style={finished ? undefined : size}
      />
    </div>
  )
}

/**
 * A story in a frame of its own, for one that fills the window: it fits the
 * frame's width, and its menu doesn't cover the docs page. Storybook can do
 * this too (`inline: false`), but its frame always starts in light and turns
 * the docs page light with it.
 */
function StoryFrame({ story }: { story: Story }) {
  const theme = React.use(DocsTheme)
  const args = useArgsInAddress(story)
  const src = `iframe.html?viewMode=story&id=${story.id}&globals=theme:${theme}&args=${args}`
  return (
    <>
      {/* A new address starts again with a new frame. */}
      <Frame key={src} story={story} src={src} />
      <p>
        <a href={src} target="_blank" rel="noreferrer">
          Open the full page
        </a>
        {isTemplate(story.title) && (
          <>
            , or copy it from{" "}
            <code>{String(story.parameters.fileName).replace("./", "")}</code>
          </>
        )}
        .
      </p>
    </>
  )
}

const isTemplate = (title: string) => title.startsWith("Templates/")

/* All of a template's stories, one after the other. */
function TemplateStories() {
  const stories = React.use(DocsContext).componentStories()
  return stories.map((story) => (
    <React.Fragment key={story.id}>
      {stories.length > 1 && <h2>{story.name}</h2>}
      <Description of={story.moduleExport} />
      <StoryFrame story={story} />
    </React.Fragment>
  ))
}

/* Like Storybook's Primary and Stories, for a component shown in frames. */
function FramedPrimary() {
  return <StoryFrame story={React.use(DocsContext).componentStories()[0]} />
}

function FramedStories() {
  const [, ...others] = React.use(DocsContext).componentStories()
  return (
    <>
      <h2>More examples</h2>
      {others.map((story) => (
        <React.Fragment key={story.id}>
          <h3>{story.name}</h3>
          <Description of={story.moduleExport} />
          <StoryFrame story={story} />
        </React.Fragment>
      ))}
    </>
  )
}

/**
 * Every component's docs page: what it is, a live example with its controls,
 * how to use it, then the other stories, each with its own note.
 *
 * A component's stories file fills it in, under `parameters`:
 * `docs.description.component` is what it is, `usage` is when and how to use it
 * (in Markdown), and each story's `note()` says what it shows. For stories that
 * fill the window, `frame` shows them in a frame that many pixels tall, and
 * `frameWidth` makes one narrower.
 */
export function ComponentPage() {
  const { preparedMeta } = useOf("meta", ["meta"])
  const { usage, frame }: { usage?: unknown; frame?: unknown } =
    preparedMeta.parameters
  const template = isTemplate(preparedMeta.title)

  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      {template ? (
        <TemplateStories />
      ) : (
        <>
          {frame ? <FramedPrimary /> : <Primary />}
          <Description of="story" />
          <Controls />
        </>
      )}
      {typeof usage === "string" && <Markdown>{usage}</Markdown>}
      {!template &&
        (frame ? (
          <FramedStories />
        ) : (
          <Stories title="More examples" includePrimary={false} />
        ))}
    </>
  )
}
