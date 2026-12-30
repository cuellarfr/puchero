---
"puchero": minor
---

- Newsreader in bold for titles and Inter for everything else, in place of Source Serif and Source Sans. Margin notes and empty-state descriptions are Inter too, no longer serif italic. Sizes changed to suit: `text-xs` is 14px, not 15px, `text-lg` is 22px, and key numbers are `text-2xl`. In the top bar, change the app's name and page title from `text-lg` to `text-base`. Give your own titles `font-bold`, and a chart's `YAxis` at least `width={36}`.
- Flexoki's full palette: `--base-50` to `--base-950`, `--paper`, `--ink`, and eight hues such as `--blue-600`. They replace Tailwind's own colors of the same names.
- New roles: `--warning` and `--info`, a tint for each hue but orange (`--green-subtle` with `--green-subtle-foreground`), and `--chart-6` to `--chart-8`.
