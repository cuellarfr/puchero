import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"

import preview from "../../../.storybook/preview"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const meta = preview.meta({
  title: "Components/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Charts from [Recharts](https://recharts.org), styled by the theme.

- \`ChartContainer\` takes a \`config\`: one entry per series, with its label and color. Inside the chart, use \`var(--color-<key>)\`.
- Set colors with \`color: "var(--chart-1)"\` and so on. Don't use the config's \`theme\` option: it only looks for the \`.dark\` class, while \`theme.css\` follows \`data-theme\` too.
- \`ChartTooltip\` with \`ChartTooltipContent\` and \`ChartLegend\` with \`ChartLegendContent\` match the theme.
- Give \`ChartContainer\` a height, such as \`h-48\`, or it takes the width's 16:9.
- Name the chart: \`role="figure"\` and \`aria-label\` on \`ChartContainer\` (a plain \`<div>\` can't take a name), and say what it shows in text near it too.`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[560px]">
        <Story />
      </div>
    ),
  ],
})

const DAYS = [
  { day: "Mon", visits: 182, visitors: 120 },
  { day: "Tue", visits: 205, visitors: 141 },
  { day: "Wed", visits: 168, visitors: 112 },
  { day: "Thu", visits: 241, visitors: 170 },
  { day: "Fri", visits: 219, visitors: 151 },
  { day: "Sat", visits: 120, visitors: 88 },
  { day: "Sun", visits: 149, visitors: 102 },
]

const areaConfig = {
  visits: { label: "Visits", color: "var(--chart-1)" },
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig

// The way beat uses it: one area chart with a legend and tooltips.
export const Area_ = meta.story({
  render: () => (
    <ChartContainer
      config={areaConfig}
      className="h-56 w-full"
      role="figure"
      aria-label="Visits and visitors per day, last 7 days"
    >
      <AreaChart data={DAYS} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis width={32} tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="visits"
          type="monotone"
          fill="var(--color-visits)"
          fillOpacity={0.1}
          stroke="var(--color-visits)"
          strokeWidth={2}
        />
        <Area
          dataKey="visitors"
          type="monotone"
          fill="var(--color-visitors)"
          fillOpacity={0.1}
          stroke="var(--color-visitors)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  ),
})

const SOURCES = [
  { source: "Direct", visits: 412 },
  { source: "Newsletter", visits: 268 },
  { source: "LinkedIn", visits: 157 },
  { source: "Search", visits: 96 },
]

const barConfig = {
  visits: { label: "Visits", color: "var(--chart-3)" },
} satisfies ChartConfig

// The way beat uses it: one horizontal bar chart with tooltips.
export const HorizontalBar = meta.story({
  render: () => (
    <ChartContainer
      config={barConfig}
      className="h-48 w-full"
      role="figure"
      aria-label="Visits by source, last 7 days"
    >
      <BarChart data={SOURCES} layout="vertical" margin={{ left: 8, right: 8 }}>
        <XAxis type="number" hide />
        <YAxis
          dataKey="source"
          type="category"
          width={80}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="visits" fill="var(--color-visits)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})
