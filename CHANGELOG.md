# puchero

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
