import preview from "../../../.storybook/preview"
import { controls, oneOf, text, toggle } from "@/docs/controls"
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
      docs: {
        description: {
          component: `A small round picture of a person, or their initials.

- Always include an \`AvatarFallback\` with one or two initials, for when there's no picture or it doesn't load.
- Next to the person's name, the picture says nothing new: use \`alt=""\`, and \`aria-hidden\` on the initials. On its own, put the name in \`alt\`.
- Three sizes: \`sm\` (24px, with one initial), the default (32px) and \`lg\` (40px).
- \`AvatarGroup\` overlaps several, and \`AvatarGroupCount\` says how many more there are.
- It's round because it's a person. For an app or a site, use a square mark, as in the sidebar.`,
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
  parameters: controls("size", "picture", "initials"),
  render: ({ size, picture, initials }) => (
    <Avatar size={size}>
      {picture && <AvatarImage src={PICTURE} alt="Ana Ruiz" />}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  ),
})

export const Initials = meta.story({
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
  render: () => (
    <Avatar>
      <AvatarImage src={PICTURE} alt="Ana Ruiz, online" />
      <AvatarFallback>AR</AvatarFallback>
      <AvatarBadge className="bg-success" aria-hidden="true" />
    </Avatar>
  ),
})

export const Group = meta.story({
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
