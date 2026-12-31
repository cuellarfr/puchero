---
version: alpha
name: puchero
description: Ink on warm paper, thin lines and few boxes, with orange only for what's current.
colors:
  light:
    background: "#fffcf0"
    foreground: "#100f0f"
    popover: "#fffcf0"
    popover-foreground: "#100f0f"
    primary: "#100f0f"
    primary-foreground: "#fffcf0"
    secondary: "#e6e4d9"
    secondary-foreground: "#100f0f"
    muted: "#f2f0e5"
    muted-foreground: "#66645f"
    accent: "#f2f0e5"
    accent-foreground: "#100f0f"
    destructive: "#af3029"
    success: "#66800b"
    warning: "#ad8301"
    info: "#205ea6"
    link: "#100f0f"
    link-underline: "#66645f"
    marker: "#bc5215"
    highlight: "#ffe7ce"
    highlight-foreground: "#100f0f"
    border: "#cecdc3"
    input: "#878580"
    ring: "#bc5215"
    red-subtle: "#ffe1d5"
    red-subtle-foreground: "#6c201c"
    yellow-subtle: "#faeec6"
    yellow-subtle-foreground: "#664d01"
    green-subtle: "#edeecf"
    green-subtle-foreground: "#3d4c07"
    cyan-subtle: "#ddf1e4"
    cyan-subtle-foreground: "#164f4a"
    blue-subtle: "#e1eceb"
    blue-subtle-foreground: "#163b66"
    purple-subtle: "#f0eaec"
    purple-subtle-foreground: "#3c2a62"
    magenta-subtle: "#fee4e5"
    magenta-subtle-foreground: "#641f46"
    chart-1: "#bc5215"
    chart-2: "#100f0f"
    chart-3: "#205ea6"
    chart-4: "#66800b"
    chart-5: "#a02f6f"
    chart-6: "#ad8301"
    chart-7: "#24837b"
    chart-8: "#5e409d"
  dark:
    background: "#100f0f"
    foreground: "#cecdc3"
    popover: "#1c1b1a"
    popover-foreground: "#cecdc3"
    primary: "#cecdc3"
    primary-foreground: "#100f0f"
    secondary: "#343331"
    secondary-foreground: "#cecdc3"
    muted: "#282726"
    muted-foreground: "#9f9d96"
    accent: "#282726"
    accent-foreground: "#cecdc3"
    destructive: "#e8705f"
    success: "#879a39"
    warning: "#d0a215"
    info: "#4385be"
    link: "#cecdc3"
    link-underline: "#9f9d96"
    marker: "#da702c"
    highlight: "#27180e"
    highlight-foreground: "#cecdc3"
    border: "#403e3c"
    input: "#6f6e69"
    ring: "#da702c"
    red-subtle: "#3e1715"
    red-subtle-foreground: "#e8705f"
    yellow-subtle: "#3a2d04"
    yellow-subtle-foreground: "#dfb431"
    green-subtle: "#252d09"
    green-subtle-foreground: "#a0af54"
    cyan-subtle: "#122f2c"
    cyan-subtle-foreground: "#5abdac"
    blue-subtle: "#12253b"
    blue-subtle-foreground: "#66a0c8"
    purple-subtle: "#261c39"
    purple-subtle-foreground: "#a699d0"
    magenta-subtle: "#39172b"
    magenta-subtle-foreground: "#e47da8"
    chart-1: "#da702c"
    chart-2: "#cecdc3"
    chart-3: "#4385be"
    chart-4: "#879a39"
    chart-5: "#ce5d97"
    chart-6: "#d0a215"
    chart-7: "#3aa99f"
    chart-8: "#735eb5"
typography:
  article-title:
    fontFamily: Newsreader
    fontSize: 54px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.01em
  page-title:
    fontFamily: Newsreader
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  section-title:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.25
  logo:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.25
  top-bar-title:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
  key-number:
    fontFamily: IBM Plex Sans
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
  body:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: Lilex
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  md: 2px
spacing:
  unit: 4px
  sm: 8px
  md: 16px
  lg: 32px
components:
  button-primary:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.primary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 28px
    padding: "{spacing.sm}"
  button-secondary:
    backgroundColor: "{colors.light.secondary}"
    textColor: "{colors.light.secondary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 28px
    padding: "{spacing.sm}"
  input:
    backgroundColor: "{colors.light.background}"
    textColor: "{colors.light.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 28px
    padding: "{spacing.sm}"
  card-box:
    backgroundColor: "{colors.light.background}"
    textColor: "{colors.light.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  row-selected:
    backgroundColor: "{colors.light.highlight}"
    textColor: "{colors.light.highlight-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
---

# puchero

## Overview

puchero is Carlos Cuellar's design system, for his own apps and site. It looks
like ink on warm paper: dark text, thin lines, few boxes and very little color.
It should feel calm and well printed, and get out of the way of what people
came to read or check.

It's built on shadcn/ui (Mira style) and Base UI, with Tailwind and Lucide
icons. Where a puchero component exists, use it before making a new one.

## Colors

Each color has a light and a dark value under the same name. Use the name for
the job, never a raw value, so both themes work.

- **Ink and paper** (`foreground`, `background`) do almost all the work. The
  main button is ink too (`primary`).
- **Orange** (`marker`) marks what's current: the page or tab you're on, the
  focus outline (`ring`), a selected row (`highlight`) and the main line in a
  chart (`chart-1`). It's never decoration, a button or a heading.
- **Links** are ink with an underline (`link`, `link-underline`). The underline
  turns orange on hover.
- **States** use `destructive`, `success`, `warning` and `info`. `success`,
  `warning` and `info` are for dots and icons, and are too light for small text.
- **Tints** (`green-subtle` with `green-subtle-foreground`, and so on) are quiet
  backgrounds for tags and notes. There's no orange one.
- **Grey text** is `muted-foreground`. `border` is for lines between things, and
  `input` for the edge of a field, never a fill.
- **Charts** use `chart-1` to `chart-8` in order, with a legend or labels.

Dark applies with `data-theme="dark"` or `class="dark"` on `<html>`. It never
follows the computer's setting by itself.

## Typography

Newsreader, in bold, is for titles. IBM Plex Sans is for everything else: text,
controls, labels and every number. Lilex is only for code.

- `article-title` and `page-title` are for the one title of a page.
- `section-title` is for sections, cards and dialogs.
- `top-bar-title` is for a page title in an app's top bar. It's IBM Plex Sans.
- `key-number` is for the few big numbers on a dashboard. Give numbers in
  columns the same width (`tabular-nums`).
- `body` is for interface text, tables and labels. Articles are larger, in lines
  of about 65 characters.
- `code` is for commands, file names and code samples. Never use it for numbers.
- `logo` is only for an app's name in its logo, always in lowercase.

To make something stand out, make it bolder or move it. Don't add a size.

## Layout

Every space is a multiple of `unit`. Use `sm` inside controls, `md` inside a box
and between related things, and `lg` between the sections of a page.

An app has a side menu that folds to icons, a thin top bar with the page title,
and one column of sections. A site has its logo and links on top, and a narrow
column of text. On a phone, columns go one under the other and the side menu
opens as a panel.

## Elevation & Depth

There are no shadows. A menu or popover that floats over the page has an ink
line. A dialog, drawer or sheet has a dark layer behind it, so a thin `border`
line is enough.

## Shapes

Every corner is `rounded.md`. Only app logos, avatars and dots are round.

Sections have no box around them: use space and a thin line. Keep a box for
something that stands apart, such as a sign-in form.

## Voice & Content Strategy

- Short, plain sentences, in sentence case. No exclamation marks.
- A button says what it does: "Add site", not "OK" or "Submit".
- An error says what happened and what to do next, without blaming the reader.
- An empty page says what will show there.
- App names are lowercase: puchero, pilota, fideo, titulares, skills, cuellar.fr.

## Components

- **Buttons:** one `button-primary` per view. Use outline or ghost for the rest,
  and a real link, styled as a button, to go to another page.
- **Fields:** a label above, a border and no fill. Put help or an error below.
- **Tables:** an ink line under the headings and thin lines between rows. Align
  numbers to the right. A selected row has a tint and an orange line on its left.
- **Tabs and menus:** the current one is semibold, with an orange line. Filled
  tabs have a grey outline in its place.
- **Highlighted menu items:** a grey fill and an ink line on the left.
- **Focus:** a solid orange line around the control, also when it has an error.
- **Key numbers:** in one strip with thin lines between them, not in cards. Say
  what each one compares with.
- **Icons:** Lucide, outline only, in the color of the text.
- **Logo:** a simple outline in an ink circle, with the name beside it.

## Do's and Don'ts

- Do use orange for what's current. Don't use it for anything else.
- Do separate sections with space and lines. Don't put each one in a card.
- Do check every screen in light and in dark.
- Do keep text at 4.5:1 contrast or more, and show where the focus is.
- Do use the color names for what's on or selected, so it also shows in high
  contrast mode. Don't add motion that ignores a wish for less of it.
- Do say a state in words too. Don't rely on color alone.
- Don't use shadows, gradients or larger corners.
- Don't use Newsreader for buttons, labels or numbers, or Lilex for anything but
  code.
- Don't center long text, or write it in capitals.
