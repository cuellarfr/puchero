# puchero

A small design system that looks like ink on paper: warm background, dark text,
thin lines and few boxes, with orange only for what's current.

**[See it live](https://puchero.cuellar.fr)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/readme-dark.png">
  <img alt="A stats dashboard made with puchero: a side menu, four key numbers in a row and a line chart." src="images/readme-light.png">
</picture>

puchero is [Carlos Cuellar](https://cuellar.fr)'s design system for personal
projects. It's built on [shadcn/ui](https://ui.shadcn.com), so you don't install a
package: a command copies the files into your project, and they're yours to change.
The name comes from a Spanish stew.

## What's in it

- **A theme in plain CSS.** Colors, type, spacing and corners are custom
  properties in [one file](src/styles/theme.css), with light and dark. It works
  with or without React and Tailwind.
- **48 components** for React, on [Base UI](https://base-ui.com) and Tailwind 4.
  Each one has a page that says when to use it and how.
- **Page templates** to copy: a dashboard, a blog post, a gallery, a sign-in page
  and error pages.
- **[DESIGN.md](DESIGN.md)**, the whole look in one file, to give to an AI tool.
- **Accessibility checks** on every example, in light and in dark.

## Install

### In a React app

You need Tailwind 4 and shadcn/ui, set up to use Base UI
(`npx shadcn@latest init`). Add the theme and its fonts first:

```sh
npx shadcn@latest add cuellarfr/puchero/tailwind#v0.6.3
```

Import it where your app starts, in place of the CSS file shadcn made. It
brings Tailwind with it:

```tsx
import "./styles/tailwind.css"
```

Then add the components you want. Each one brings the others it needs:

```sh
npx shadcn@latest add cuellarfr/puchero/button#v0.6.3 cuellarfr/puchero/sidebar#v0.6.3
```

```tsx
import { Button } from "@/components/ui/button"

export function SaveButton() {
  return <Button variant="outline">Save</Button>
}
```

Keep the version (`#v0.6.3`) in the command, so you know which one you have.
puchero changes as Carlos's projects need it to, and the
[changelog](CHANGELOG.md) says what's different.

### Only the theme

Copy [theme.css](src/styles/theme.css) into your site and use its variables. The
fonts aren't included, so load Newsreader, IBM Plex Sans and Lilex yourself.

```html
<link rel="stylesheet" href="theme.css" />
<style>
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
  }
</style>
```

### Dark mode

Add `data-theme="dark"` or `class="dark"` to `<html>`. puchero doesn't follow the
computer's setting by itself, so your site decides.

### Update

Look at the difference first, then overwrite. That replaces any changes you made
to the file.

```sh
npx shadcn@latest add cuellarfr/puchero/button#v0.6.3 --diff
npx shadcn@latest add cuellarfr/puchero/button#v0.6.3 --overwrite
```

## Components

| For        | Components                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| Actions    | Button, Button group, Toggle, Toggle group, Dropdown menu                                                     |
| Forms      | Field, Label, Input, Input group, Textarea, Select, Combobox, Checkbox, Radio group, Switch, Slider, Calendar |
| Data       | Table, Table bar\*, Sort button\*, Filter chip\*, Chart, Stat strip\*, Detail list\*, Progress                |
| Navigation | Sidebar, Navigation menu, Breadcrumb, Pagination, Tabs                                                        |
| Panels     | Dialog, Alert dialog, Sheet, Drawer, Popover, Tooltip                                                         |
| Messages   | Alert, Toast (`sonner`), Empty, Skeleton, Spinner, Status dot\*                                               |
| Content    | Card, Accordion, Avatar, Badge, Separator, Margin note\*                                                      |

\* puchero's own. The others come from shadcn/ui, changed where the theme alone
couldn't give them the look. [MAINTAINING.md](MAINTAINING.md#changes-to-shadcn-files)
lists each change and why.

## Work on it

You need Node 22.12 or newer.

```sh
git clone https://github.com/cuellarfr/puchero.git
cd puchero
npm install
npm run storybook                 # http://localhost:6006
npx playwright install chromium   # once, for the tests
npm test
```

[MAINTAINING.md](MAINTAINING.md) explains how the repo is put together and how a
version is released.

## Thanks to

- [shadcn/ui](https://ui.shadcn.com) (MIT) for the components, and
  [Base UI](https://base-ui.com) (MIT) underneath them
- [Flexoki](https://stephango.com/flexoki) by Steph Ango (MIT) for the colors
- [Lucide](https://lucide.dev) (ISC) for the icons
- [Newsreader](https://github.com/productiontype/Newsreader),
  [IBM Plex Sans](https://github.com/IBM/plex) and
  [Lilex](https://github.com/mishamyrt/Lilex) (all OFL) for the type

## License

[MIT](LICENSE). The parts that come from other projects keep their own licenses,
listed in [THIRD-PARTY.md](THIRD-PARTY.md).
