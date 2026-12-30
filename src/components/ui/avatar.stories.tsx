import preview from "../../../.storybook/preview"
import { controls, note, oneOf, text, toggle } from "@/docs/controls"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./avatar"

const meta = preview
  .type<{ args: { picture?: boolean; initials?: string } }>()
  .meta({
    title: "Components/Avatar",
    component: Avatar,
    tags: ["autodocs"],
    parameters: {
      usage: `
## When to use it

- **Good for** showing who did something, in a list, a comment or an account menu.
- **Not for** an app or a site. It's round because it's a person. For the rest, use a square mark, as in the [sidebar](?path=/docs/components-sidebar--docs).
- If you only have initials, and the name is written right beside them, ask if the avatar adds anything.

## How to use it

- **Always include an \`AvatarFallback\`** with one or two initials. It shows when there's no picture, or when the picture doesn't load.
- **Pick a size:** \`sm\` is 24px and fits one initial, the default is 32px, and \`lg\` is 40px.
- **Put several in an \`AvatarGroup\`,** which overlaps them, and end with an \`AvatarGroupCount\` for the rest.
- **Add a state with \`AvatarBadge\`,** a small dot in the corner.

## Accessibility

On its own, put the person's name in \`alt\`. Beside their name, the picture says nothing new: use \`alt=""\`, and \`aria-hidden="true"\` on the initials. A badge is only a color, so write its meaning in \`alt\` or beside it.
`,
      docs: {
        description: {
          component: `A small round picture of a person, or their initials when there's no picture.`,
        },
      },
    },
  })

// A drawing, so the story doesn't load a picture from the web.
const PICTURE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#cecdc3"/><circle cx="16" cy="13" r="6" fill="#575653"/><path d="M4 32a12 10 0 0 1 24 0" fill="#575653"/></svg>`
  )

export const Default = meta.story({
  args: { size: "default", picture: true, initials: "AR" },
  argTypes: {
    size: oneOf("default", "sm", "lg"),
    picture: toggle,
    initials: { ...text, if: { arg: "picture", truthy: false } },
  },
  parameters: {
    ...controls("size", "picture", "initials"),
    ...note(
      `A picture on its own, with the name in \`alt\`. Turn off the picture to see the initials.`
    ),
  },
  render: ({ size, picture, initials }) => (
    <Avatar size={size}>
      {picture && <AvatarImage src={PICTURE} alt="Ana Ruiz" />}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  ),
})

export const Initials = meta.story({
  parameters: note(
    `Beside the name, the initials are hidden from screen readers, so nobody hears the name twice.`
  ),
  render: () => (
    <div className="flex items-center gap-2 text-xs">
      <Avatar>
        <AvatarFallback aria-hidden="true">AR</AvatarFallback>
      </Avatar>
      Ana Ruiz
    </div>
  ),
})

export const Sizes = meta.story({
  parameters: note(
    `Small, default and large. Use one size in a list, so the names line up.`
  ),
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>A</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
    </div>
  ),
})

export const WithBadge = meta.story({
  parameters: note(
    `A dot for "online". The \`alt\` says "Ana Ruiz, online", because the dot alone doesn't.`
  ),
  render: () => (
    <Avatar>
      <AvatarImage src={PICTURE} alt="Ana Ruiz, online" />
      <AvatarFallback>AR</AvatarFallback>
      <AvatarBadge className="bg-success" aria-hidden="true" />
    </Avatar>
  ),
})

export const Group = meta.story({
  parameters: note(
    `Shows a few people and counts the rest. If it matters who they all are, use a list with names.`
  ),
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src={PICTURE} alt="Ana Ruiz" />
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>LM</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
})
