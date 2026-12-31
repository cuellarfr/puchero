# puchero

## 0.7.1

### Patch Changes

- Sheet: the close button has an outline and is easier to see, and long titles no longer run under it.

## 0.7.0

### Minor Changes

- 615fdc9: Support for two settings of the reader's computer.

  - High contrast mode, such as Windows contrast themes: what's on, selected or current shows again, and so do menus' edges, focus, progress bars and chart legends.
  - Less motion: nothing slides or fades, and skeletons stay still. Spinners keep turning. `tailwind.css` applies this to the whole page, so it also covers your own animations.

### Patch Changes

- c76d551: The DESIGN.md page says which tools can use the file, has a button to download it, and shows it as code.

## 0.6.3

### Patch Changes

- 95109d6: Accessibility: things that were too pale to see now reach 3:1 contrast.

  - Keyboard focus is a solid orange line everywhere, including on fields with an error, tab panels and red buttons.
  - The highlighted item in a dropdown menu, select or combobox has an ink line on its left.
  - A selected table row has an orange line on its left.
  - Error borders are the full red in dark.

- 95109d6: Tabs: in the filled look, the current tab has a grey outline in light too, so it stands out from the strip. In dark the outline is a little lighter.

## 0.6.2

### Patch Changes

- 20c1d30: The Storybook site can be installed as an app, with larger icons, and its page titles say puchero in place of Storybook.

## 0.6.1

### Patch Changes

- d117d7a: Storybook has puchero's pot as its favicon.
- 3f132b8: An MIT license, and a README for people new to puchero.
- e27118d: The Brand page and the Introduction show the logo of titulares.

## 0.6.0

### Minor Changes

- d8a5daf: Lilex for code, as `--font-mono` in the theme and `font-mono` in Tailwind, with its joined signs. Numbers in chart tooltips are IBM Plex Sans. The `tailwind` item brings the font; a site that loads its own fonts needs to add it.
- 83f44d6: IBM Plex Sans in place of Inter, to go with Lilex. Titles and logos are still Newsreader. The text is a little narrower. The `tailwind` item brings the font; a site that loads its own fonts needs to change Inter for it.

### Patch Changes

- 74e466f: A Brand page under Foundations, with the logos of puchero, pilota, fideo and cuellar.fr and how to use them.
- 02849ea: Every component's docs page says when to use it, how to use it well and what to know for accessibility, with a note on each example.
- bd92cb0: The Spacing and corners page shows the one corner up close, in place of seven squares that looked the same.
- 714c17f: A Get started section in Storybook: Introduction, Install, DESIGN.md and this changelog. `DESIGN.md` is new, and explains the look in one file for AI tools. The Introduction opens with the logos moving like a ticker.
- 3a92ada: The Icons page searches the whole Lucide library, by name or by meaning, and copies the import line. The Introduction's title has the pot next to it.
- 3700282: Sheets, drawers, dialogs and the sidebar on phones have a thin grey line at the edge instead of an ink one, which was too bright in dark.
- ff30e66: The sidebar example and the docs use the round logos.
  The Sidebar docs page follows dark, and shows its phone example at a phone's width.
- 8447a2f: Storybook's sidebar, toolbars and docs pages use puchero's colors and fonts, and follow the light/dark switch.
- 25c5073: Templates in Storybook: a dashboard (the old specimen), a blog post, a gallery, a sign-in page and error pages.

## 0.5.0

### Minor Changes

- d3750df: - Newsreader in bold for titles and Inter for everything else, in place of Source Serif and Source Sans. Margin notes and empty-state descriptions are Inter too, no longer serif italic. Sizes changed to suit: `text-xs` is 14px, not 15px, `text-lg` is 22px, and key numbers are `text-2xl`. In the top bar, change the app's name and page title from `text-lg` to `text-base`. Give your own titles `font-bold`, and a chart's `YAxis` at least `width={36}`.
  - Flexoki's full palette: `--base-50` to `--base-950`, `--paper`, `--ink`, and eight hues such as `--blue-600`. They replace Tailwind's own colors of the same names.
  - New roles: `--warning` and `--info`, a tint for each hue but orange (`--green-subtle` with `--green-subtle-foreground`), and `--chart-6` to `--chart-8`.

### Patch Changes

- 7b1aaff: Storybook: controls that change each component's main story.

## 0.4.0

### Minor Changes

- 40fb72a: Four components from shadcn: `toggle`, `toggle-group`, `button-group` and `navigation-menu`.
- 3e6ecec: Five components from shadcn: `breadcrumb`, `pagination`, `accordion`, `avatar` and `drawer`.
- 03481aa: Five components: `badge` and `dropdown-menu` from shadcn, and puchero's own `filter-chip`, `detail-list` and `status-dot`.
- d4699ad: Seven form elements from shadcn: `checkbox`, `radio-group`, `switch`, `textarea`, `input-group`, `combobox` and `slider`.
- 4da77fc: Five components from shadcn: `dialog`, `alert-dialog`, `popover`, `calendar` (which brings React DayPicker) and `sonner`, for toasts.

## 0.3.1

### Patch Changes

- Chart axis labels and radar labels follow the theme again. Recharts 3.11 sets a fixed grey on them, which was hard to read in dark. `chart` now asks for Recharts 3.11 or newer.

## 0.3.0

### Minor Changes

- Ink and paper colors from Flexoki, and one 2px corner. Orange (`--marker`) now marks only what's current, and links are ink with an underline (`--link-underline`). `--input` is a real grey for field borders, so don't use it as a fill.
- Source Sans for text and Source Serif for titles, in place of Inter, and larger sizes under the same names: `text-xs` is 15px, not 13px. Text takes more room, so look at your screens before updating. New `--reading-size`, `--reading-leading` and `--reading-measure` for articles.
- Fewer boxes. A plain `Card` has no background, outline or side padding, so layouts change: use `<Card variant="box">` where you need the box, and more space between plain cards. Alerts have a line above and below, the current tab and menu item are semibold with an orange line, and nothing has a shadow. The sidebar's button has a menu icon and goes inside the menu, so move it there and keep one in the page header for phones.
- Three components of puchero's own: `table-bar`, `stat-strip` and `margin-note`. Tables have an ink line under quieter headings and line up with their title. Chart axis labels follow the theme in dark, and charts show a focus outline.

  Upgrading: larger text and plain cards change layouts, so look at every screen before you update a project. Look at each component with `--diff` before `--overwrite`.

## 0.2.0

### Minor Changes

- A refined look. Orange now marks what's interactive or current: links and
  the link button, the focus outline, the current tab and menu item, and a
  selected row, with new `--highlight` colors. Body text, controls and tables
  are 13px (`text-xs`), card titles 16px semibold, and large text is set a
  little tighter. Light-mode fields have no grey fill, and the focus glow is
  stronger. Storybook has a Specimen page and is published at
  puchero.cuellar.fr.

  Upgrading: the theme, `tailwind`, button, card, input, select, sidebar,
  table and tabs changed. Look at each with `--diff` before `--overwrite`.

## 0.1.0

### Minor Changes

- First version: the theme (`theme.css` and `tailwind.css`), 18 components from
  public shadcn in the Mira style plus puchero's own sort button, and a shadcn
  registry to install them from this repo.
