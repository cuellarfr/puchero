import * as React from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"

import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { controls, oneOf, toggle } from "@/docs/controls"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const meta = preview
  .type<{
    args: {
      curve?: "linear" | "monotone" | "step"
      grid?: boolean
      legend?: boolean
      tooltip?: "dot" | "line" | "dashed"
    }
  }>()
  .meta({
    title: "Components/Chart",
    // Typed loosely, because the props it requires are not controls.
    component: ChartContainer as React.ComponentType<object>,
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: `Charts from [Recharts](https://recharts.org), styled by the theme.

- \`ChartContainer\` takes a \`config\`: one entry per series, with its label and color. Inside the chart, use \`var(--color-<key>)\`.
- Set colors with \`color: "var(--chart-1)"\` and so on. Don't use the config's \`theme\` option: it only looks for the \`.dark\` class, while \`theme.css\` follows \`data-theme\` too.
- \`ChartTooltip\` with \`ChartTooltipContent\` and \`ChartLegend\` with \`ChartLegendContent\` match the theme.
- Draw lines straight (\`type="linear"\`) with no fill. The main line is \`--chart-1\` at 2.5px, and the one it's compared with is \`--chart-2\` at 1.5px.
- An area has a very pale fill (\`fillOpacity={0.12}\`) under the same lines. Use it for one amount over time; for a comparison, lines are clearer.
- Bars are easier to compare than slices or rings. Keep a pie to five slices or fewer and write the name and value beside each one. Use a radial chart for one share of a whole, and a radar for the same few measures of two things.
- Any two of \`--chart-1\` to \`--chart-3\` are easy to tell apart. Keep to those three, or add labels when you need \`--chart-4\` and \`--chart-5\`.
- Leave a line of \`--background\` between stacked bars and slices (\`stroke="var(--background)"\`).
- Set round steps on the axis with \`ticks\`, \`domain\` and \`interval={0}\`, or Recharts may skip a label. Without a legend on top, add \`margin={{ top: 12 }}\` so the highest label isn't cut.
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

// Recharts colors these labels itself, so check that the theme's color wins.
async function expectThemedLabels({
  canvasElement,
}: {
  canvasElement: HTMLElement
}) {
  const probe = document.createElement("span")
  probe.style.color = "var(--muted-foreground)"
  canvasElement.append(probe)
  const themed = getComputedStyle(probe).color
  probe.remove()

  await waitFor(() => {
    const labels = canvasElement.querySelectorAll(
      ".recharts-cartesian-axis-tick-value, .recharts-polar-angle-axis-tick-value"
    )
    expect(labels.length).toBeGreaterThan(0)
    for (const label of labels) {
      expect(getComputedStyle(label).fill).toBe(themed)
    }
  })
}

const DAYS = [
  { day: "Mon", visits: 182, visitors: 120 },
  { day: "Tue", visits: 205, visitors: 141 },
  { day: "Wed", visits: 168, visitors: 112 },
  { day: "Thu", visits: 241, visitors: 170 },
  { day: "Fri", visits: 219, visitors: 151 },
  { day: "Sat", visits: 120, visitors: 88 },
  { day: "Sun", visits: 149, visitors: 102 },
]

const lineConfig = {
  visits: { label: "Visits", color: "var(--chart-1)" },
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig

// Straight lines and no fill: the main one in orange, the one it's compared
// with in ink. The steps on the axis are set by hand, so none is skipped.
export const Lines = meta.story({
  args: { curve: "linear", grid: true, legend: true, tooltip: "dot" },
  argTypes: {
    curve: oneOf("linear", "monotone", "step"),
    grid: toggle,
    legend: toggle,
    tooltip: oneOf("dot", "line", "dashed"),
  },
  parameters: controls("curve", "grid", "legend", "tooltip"),
  play: expectThemedLabels,
  render: ({ curve, grid, legend, tooltip }) => (
    <ChartContainer
      config={lineConfig}
      className="h-56 w-full"
      role="figure"
      aria-label="Visits and visitors per day, last 7 days"
    >
      <LineChart data={DAYS} margin={{ left: 0, right: 8 }}>
        {grid && <CartesianGrid vertical={false} />}
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          padding={{ left: 24, right: 24 }}
        />
        <YAxis
          width={36}
          tickLine={false}
          axisLine={false}
          ticks={[0, 100, 200, 300]}
          domain={[0, 300]}
          interval={0}
        />
        <ChartTooltip content={<ChartTooltipContent indicator={tooltip} />} />
        {legend && (
          <ChartLegend
            verticalAlign="top"
            itemSorter={null}
            content={<ChartLegendContent className="justify-start" />}
          />
        )}
        <Line
          dataKey="visits"
          type={curve}
          stroke="var(--color-visits)"
          strokeWidth={2.5}
          dot={false}
        />
        <Line
          dataKey="visitors"
          type={curve}
          stroke="var(--color-visitors)"
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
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

// The way pilota uses it: one horizontal bar chart with tooltips.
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
        <Bar dataKey="visits" fill="var(--color-visits)" radius={2} />
      </BarChart>
    </ChartContainer>
  ),
})

// One amount over time, with a pale fill. The comparison line has none.
export const Areas = meta.story({
  render: () => (
    <ChartContainer
      config={lineConfig}
      className="h-56 w-full"
      role="figure"
      aria-label="Visits and visitors per day, as an area"
    >
      <AreaChart data={DAYS} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          padding={{ left: 24, right: 24 }}
        />
        <YAxis
          width={36}
          tickLine={false}
          axisLine={false}
          ticks={[0, 100, 200, 300]}
          domain={[0, 300]}
          interval={0}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend
          verticalAlign="top"
          itemSorter={null}
          content={<ChartLegendContent className="justify-start" />}
        />
        <Area
          dataKey="visits"
          type="linear"
          stroke="var(--color-visits)"
          strokeWidth={2.5}
          fill="var(--color-visits)"
          fillOpacity={0.12}
        />
        <Area
          dataKey="visitors"
          type="linear"
          stroke="var(--color-visitors)"
          strokeWidth={1.5}
          fill="none"
        />
      </AreaChart>
    </ChartContainer>
  ),
})

export const VerticalBars = meta.story({
  render: () => (
    <ChartContainer
      config={barConfig}
      className="h-56 w-full"
      role="figure"
      aria-label="Visits per day, as bars"
    >
      <BarChart data={DAYS} margin={{ top: 12, left: 0, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis
          width={36}
          tickLine={false}
          axisLine={false}
          ticks={[0, 100, 200, 300]}
          domain={[0, 300]}
          interval={0}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar
          dataKey="visits"
          fill="var(--color-visits)"
          radius={2}
          maxBarSize={40}
        />
      </BarChart>
    </ChartContainer>
  ),
})

const DEVICES = [
  { day: "Mon", desktop: 104, mobile: 66, tablet: 12 },
  { day: "Tue", desktop: 116, mobile: 75, tablet: 14 },
  { day: "Wed", desktop: 98, mobile: 60, tablet: 10 },
  { day: "Thu", desktop: 132, mobile: 92, tablet: 17 },
  { day: "Fri", desktop: 118, mobile: 86, tablet: 15 },
  { day: "Sat", desktop: 52, mobile: 58, tablet: 10 },
  { day: "Sun", desktop: 70, mobile: 65, tablet: 14 },
]

const deviceConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
  tablet: { label: "Tablet", color: "var(--chart-3)" },
} satisfies ChartConfig

// Parts of a total. The first series is at the bottom, where it's easiest to
// compare, so put the main one there.
export const StackedBars = meta.story({
  render: () => (
    <ChartContainer
      config={deviceConfig}
      className="h-56 w-full"
      role="figure"
      aria-label="Visits per day by device"
    >
      <BarChart data={DEVICES} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis
          width={36}
          tickLine={false}
          axisLine={false}
          ticks={[0, 100, 200, 300]}
          domain={[0, 300]}
          interval={0}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend
          verticalAlign="top"
          itemSorter={null}
          content={<ChartLegendContent className="justify-start" />}
        />
        <Bar
          dataKey="desktop"
          stackId="visits"
          fill="var(--color-desktop)"
          stroke="var(--background)"
          maxBarSize={40}
        />
        <Bar
          dataKey="mobile"
          stackId="visits"
          fill="var(--color-mobile)"
          stroke="var(--background)"
          maxBarSize={40}
        />
        <Bar
          dataKey="tablet"
          stackId="visits"
          fill="var(--color-tablet)"
          stroke="var(--background)"
          maxBarSize={40}
        />
      </BarChart>
    </ChartContainer>
  ),
})

// A big number and a label in the middle of a round chart.
function CenterLabel({ value, children }: { value: string; children: string }) {
  return (
    <Label
      content={({ viewBox }) => {
        if (!viewBox || !("cx" in viewBox)) return null
        const { cx = 0, cy = 0 } = viewBox
        return (
          <text x={cx} y={cy} textAnchor="middle">
            <tspan
              x={cx}
              y={cy + 4}
              className="fill-foreground text-3xl font-semibold tabular-nums"
            >
              {value}
            </tspan>
            <tspan x={cx} y={cy + 26} className="fill-muted-foreground text-xs">
              {children}
            </tspan>
          </text>
        )
      }}
    />
  )
}

const SHARES = [
  { source: "direct", visits: 512, fill: "var(--color-direct)" },
  { source: "rss", visits: 318, fill: "var(--color-rss)" },
  { source: "bluesky", visits: 241, fill: "var(--color-bluesky)" },
  { source: "github", visits: 129, fill: "var(--color-github)" },
  { source: "other", visits: 84, fill: "var(--color-other)" },
]

const shareConfig = {
  visits: { label: "Visits" },
  direct: { label: "Direct", color: "var(--chart-1)" },
  rss: { label: "RSS", color: "var(--chart-2)" },
  bluesky: { label: "Bluesky", color: "var(--chart-3)" },
  github: { label: "GitHub", color: "var(--chart-4)" },
  other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

// All five colors. Each slice has its name and value beside it, so nobody has
// to match colors with a legend.
export const PieWithLabels = meta.story({
  render: () => (
    <ChartContainer
      config={shareConfig}
      className="h-72 w-full"
      role="figure"
      aria-label="Visits by source, as a pie"
    >
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="source" hideLabel />}
        />
        <Pie
          data={SHARES}
          dataKey="visits"
          nameKey="source"
          innerRadius={64}
          outerRadius={100}
          startAngle={90}
          endAngle={-270}
          stroke="var(--background)"
          strokeWidth={2}
          rootTabIndex={-1}
          labelLine={false}
          label={({ x, y, textAnchor, name, value }) => (
            <text
              x={x}
              y={y}
              textAnchor={textAnchor}
              dominantBaseline="central"
              className="fill-foreground tabular-nums"
            >
              {shareConfig[name as keyof typeof shareConfig].label} {value}
            </text>
          )}
        >
          <CenterLabel value="1,284">visits</CenterLabel>
        </Pie>
      </PieChart>
    </ChartContainer>
  ),
})

const HOURS = [
  { time: "Morning", week: 82, before: 64 },
  { time: "Noon", week: 58, before: 70 },
  { time: "Afternoon", week: 74, before: 61 },
  { time: "Evening", week: 91, before: 72 },
  { time: "Night", week: 34, before: 40 },
]

const hoursConfig = {
  week: { label: "This week", color: "var(--chart-1)" },
  before: { label: "The week before", color: "var(--chart-2)" },
} satisfies ChartConfig

// The same few measures of two things. Like the lines: the main one is thicker,
// with a pale fill.
export const RadarComparison = meta.story({
  play: expectThemedLabels,
  render: () => (
    <ChartContainer
      config={hoursConfig}
      className="h-72 w-full"
      role="figure"
      aria-label="Visits by time of day, this week and the week before"
    >
      <RadarChart data={HOURS} outerRadius={95}>
        <PolarGrid />
        <PolarAngleAxis dataKey="time" />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend
          verticalAlign="top"
          itemSorter={null}
          content={<ChartLegendContent className="justify-start" />}
        />
        <Radar
          dataKey="week"
          stroke="var(--color-week)"
          strokeWidth={2.5}
          fill="var(--color-week)"
          fillOpacity={0.12}
        />
        <Radar
          dataKey="before"
          stroke="var(--color-before)"
          strokeWidth={1.5}
          fill="none"
        />
      </RadarChart>
    </ChartContainer>
  ),
})

const mobileConfig = {
  share: { label: "On mobile", color: "var(--chart-1)" },
} satisfies ChartConfig

// One share of a whole, with the number in the middle.
export const RadialShare = meta.story({
  render: () => (
    <ChartContainer
      config={mobileConfig}
      className="h-52 w-full"
      role="figure"
      aria-label="38% of visits are on mobile"
    >
      <RadialBarChart
        data={[{ share: 38 }]}
        startAngle={90}
        endAngle={-270}
        innerRadius={76}
        outerRadius={96}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
          axisLine={false}
        />
        <RadialBar dataKey="share" fill="var(--color-share)" background />
        <PolarRadiusAxis
          type="category"
          tick={false}
          tickLine={false}
          axisLine={false}
        >
          <CenterLabel value="38%">on mobile</CenterLabel>
        </PolarRadiusAxis>
      </RadialBarChart>
    </ChartContainer>
  ),
})

// The tooltip's three markers, shown open: \`dot\` (the default), \`line\` and
// \`dashed\`, set with \`indicator\`.
export const TooltipStyles = meta.story({
  render: () => (
    <div className="flex flex-col gap-6">
      {(["dot", "line", "dashed"] as const).map((indicator) => (
        <ChartContainer
          key={indicator}
          config={lineConfig}
          className="h-36 w-full"
          role="figure"
          aria-label={`Visits and visitors per day, with the ${indicator} tooltip`}
        >
          <BarChart data={DAYS}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <ChartTooltip
              defaultIndex={2}
              content={<ChartTooltipContent indicator={indicator} />}
            />
            <Bar dataKey="visits" fill="var(--color-visits)" radius={2} />
            <Bar dataKey="visitors" fill="var(--color-visitors)" radius={2} />
          </BarChart>
        </ChartContainer>
      ))}
    </div>
  ),
})

export const InCard = meta.story({
  render: () => (
    <Card variant="box">
      <CardHeader>
        <CardTitle>
          <h2>Visits per day</h2>
        </CardTitle>
        <CardDescription>Thursday was the busiest day.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={barConfig}
          className="h-48 w-full"
          role="figure"
          aria-label="Visits per day, in a card"
        >
          <BarChart data={DAYS}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="visits"
              fill="var(--color-visits)"
              radius={2}
              maxBarSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  ),
})
