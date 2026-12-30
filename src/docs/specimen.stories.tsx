import * as React from "react"
import {
  ChartNoAxesColumn,
  CircleAlert,
  CookingPot,
  FileText,
  Globe,
  Inbox,
  Settings,
} from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import preview from "../../.storybook/preview"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MarginNote } from "@/components/ui/margin-note"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { ARIA_SORT, SortButton } from "@/components/ui/sort-button"
import { Spinner } from "@/components/ui/spinner"
import { Stat, StatStrip } from "@/components/ui/stat-strip"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TableBar } from "@/components/ui/table-bar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = preview.meta({
  title: "Foundations/Specimen",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `The components on one screen, laid out like pilota's overview. Use it to judge a change to the theme: switch light and dark, and compare it with the screenshot from before the change.`,
      },
    },
  },
})

const PERIODS = { "7d": "Last 7 days", "30d": "Last 30 days" }

const DAYS = [
  { day: "Mon", visits: 182, visitors: 120 },
  { day: "Tue", visits: 205, visitors: 141 },
  { day: "Wed", visits: 168, visitors: 112 },
  { day: "Thu", visits: 241, visitors: 170 },
  { day: "Fri", visits: 219, visitors: 151 },
  { day: "Sat", visits: 120, visitors: 88 },
  { day: "Sun", visits: 149, visitors: 102 },
]

const chartConfig = {
  visits: { label: "Visits", color: "var(--chart-1)" },
  visitors: { label: "Visitors", color: "var(--chart-2)" },
} satisfies ChartConfig

const PAGES = [
  { path: "/", visits: 412, visitors: 268, time: "0:48", change: "+12%" },
  {
    path: "/blog/design-systems",
    visits: 268,
    visitors: 221,
    time: "3:52",
    change: "+84%",
  },
  { path: "/work", visits: 157, visitors: 118, time: "1:20", change: "−6%" },
  { path: "/about", visits: 94, visitors: 81, time: "0:41", change: "+3%" },
  {
    path: "/blog/fideo",
    visits: 71,
    visitors: 60,
    time: "2:35",
    change: "−18%",
  },
]
const MOST_PAGE_VISITS = Math.max(...PAGES.map((page) => page.visits))

const SOURCES = [
  { source: "Direct", visits: 512 },
  { source: "RSS", visits: 318 },
  { source: "Bluesky", visits: 241 },
  { source: "GitHub", visits: 129 },
  { source: "Other", visits: 84 },
]
const MOST_SOURCE_VISITS = Math.max(...SOURCES.map((s) => s.visits))

const MENU = [
  { title: "Overview", icon: ChartNoAxesColumn, active: true },
  { title: "Pages", icon: FileText },
  { title: "Sources", icon: Globe },
]

function Specimen() {
  const [selected, setSelected] = React.useState("/blog/design-systems")
  return (
    <SidebarProvider className="min-h-svh">
      <Sidebar collapsible="icon">
        {/* As tall as the page header, so the name and the title line up. */}
        <SidebarHeader className="h-12 justify-center border-b border-transparent">
          <div className="flex items-center gap-2 px-1">
            <SidebarTrigger />
            {/* The app's mark. Folded, only the menu button fits. */}
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-md bg-foreground text-background group-data-[collapsible=icon]:hidden"
            >
              <CookingPot className="size-4" />
            </span>
            <span className="text-base font-semibold group-data-[collapsible=icon]:hidden">
              puchero
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent role="navigation" aria-label="Main">
          <SidebarGroup>
            <SidebarGroupLabel>Stats</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {MENU.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={item.active}
                      render={<a href="#" />}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <Settings aria-hidden="true" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="bg-page">
        <header className="flex min-h-12 flex-wrap items-center gap-2 border-b bg-background px-4 py-1.5 md:px-7">
          {/* On a phone the menu is closed, so the page needs a button too. */}
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-base font-semibold">Overview</h1>
          <div className="ml-auto flex items-center gap-2">
            <Select items={PERIODS} defaultValue="7d">
              <SelectTrigger aria-label="Period" className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(PERIODS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button>Export</Button>
          </div>
        </header>

        {/* The grids below follow the width of this container, not the window's. */}
        <div className="@container p-4 md:p-7">
          <div className="flex flex-col gap-8">
            <Tabs defaultValue="all">
              <TabsList variant="line" aria-label="Device" className="px-0">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="desktop">Desktop</TabsTrigger>
                <TabsTrigger value="mobile">Mobile</TabsTrigger>
              </TabsList>
            </Tabs>

            <Alert variant="destructive">
              <CircleAlert aria-hidden="true" />
              <AlertTitle>Yesterday's report didn't send</AlertTitle>
              <AlertDescription>
                It will try again tonight. Nothing is lost.
              </AlertDescription>
            </Alert>

            <StatStrip>
              <Stat
                label="Visits"
                value="1,284"
                comparison="1,141 the week before"
              />
              <Stat
                label="Visitors"
                value="884"
                comparison="802 the week before"
              />
              <Stat
                label="Pages per visit"
                value="1.8"
                comparison="1.8 the week before"
              />
              <Stat
                label="On mobile"
                value="38%"
                comparison="35% the week before"
              />
            </StatStrip>

            <Card>
              <CardHeader>
                <CardTitle>
                  <h2>Visits per day</h2>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_13rem] @3xl:gap-8">
                <ChartContainer
                  config={chartConfig}
                  className="h-64 w-full"
                  role="figure"
                  aria-label="Visits and visitors per day, last 7 days"
                >
                  <LineChart data={DAYS} margin={{ left: 0, right: 8 }}>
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
                    <Line
                      dataKey="visits"
                      type="linear"
                      stroke="var(--color-visits)"
                      strokeWidth={2.5}
                      dot={false}
                    />
                    <Line
                      dataKey="visitors"
                      type="linear"
                      stroke="var(--color-visitors)"
                      strokeWidth={1.5}
                      dot={false}
                    />
                  </LineChart>
                </ChartContainer>
                <MarginNote>
                  <strong>Thursday.</strong> The design systems post went out
                  that morning and brought the busiest day of the week.
                </MarginNote>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 items-start gap-8 @3xl:grid-cols-[minmax(0,1fr)_13rem]">
              <Card>
                <CardHeader>
                  <CardTitle>
                    <h2>Top pages</h2>
                  </CardTitle>
                  <CardAction className="row-span-1">
                    <Button variant="link" size="sm" className="px-0">
                      See all
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <Table aria-label="Top pages">
                    <TableHeader>
                      <TableRow>
                        <TableHead aria-sort={ARIA_SORT.none}>
                          <SortButton direction="none">Page</SortButton>
                        </TableHead>
                        <TableHead
                          aria-sort={ARIA_SORT.desc}
                          className="text-right"
                        >
                          <SortButton direction="desc">Visits</SortButton>
                        </TableHead>
                        <TableHead className="text-right">Visitors</TableHead>
                        <TableHead className="hidden text-right @xl:table-cell">
                          Time
                        </TableHead>
                        <TableHead className="text-right">Change</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {PAGES.map((page) => (
                        <TableRow
                          key={page.path}
                          data-state={
                            selected === page.path ? "selected" : undefined
                          }
                        >
                          <TableCell className="relative">
                            <Button
                              variant="link"
                              size="xs"
                              className="px-0"
                              aria-pressed={selected === page.path}
                              onClick={() => setSelected(page.path)}
                            >
                              {page.path}
                            </Button>
                            <TableBar
                              value={page.visits}
                              max={MOST_PAGE_VISITS}
                            />
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {page.visits}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {page.visitors}
                          </TableCell>
                          <TableCell className="hidden text-right tabular-nums @xl:table-cell">
                            {page.time}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {page.change}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>
                    <h2>Sources</h2>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table aria-label="Sources">
                    <TableHeader>
                      <TableRow>
                        <TableHead>From</TableHead>
                        <TableHead className="text-right">Visits</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {SOURCES.map((item) => (
                        <TableRow key={item.source}>
                          <TableCell className="relative">
                            {item.source}
                            <TableBar
                              value={item.visits}
                              max={MOST_SOURCE_VISITS}
                            />
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {item.visits}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* The components the mockup doesn't show. */}
            <div className="grid grid-cols-1 items-start gap-8 @xl:grid-cols-2 @4xl:grid-cols-3">
              <Card variant="box">
                <CardHeader>
                  <CardTitle>
                    <h2>Sign in</h2>
                  </CardTitle>
                  <CardDescription>To see your own sites.</CardDescription>
                </CardHeader>
                <CardContent>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="specimen-email">Email</FieldLabel>
                      <Input
                        id="specimen-email"
                        type="email"
                        placeholder="you@example.com"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="specimen-password">
                        Password
                      </FieldLabel>
                      <Input
                        id="specimen-password"
                        type="password"
                        aria-describedby="specimen-password-description"
                      />
                      <FieldDescription id="specimen-password-description">
                        At least 12 characters.
                      </FieldDescription>
                    </Field>
                  </FieldGroup>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button>Sign in</Button>
                  <Button variant="ghost">
                    <Spinner aria-hidden="true" />
                    Checking
                  </Button>
                </CardFooter>
              </Card>

              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Inbox aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>No visits from search yet</EmptyTitle>
                  <EmptyDescription>
                    They'll show here once they start.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>

              <div className="flex flex-col gap-8">
                <Progress value={38}>
                  <ProgressLabel>Share of visits on mobile</ProgressLabel>
                  <ProgressValue />
                </Progress>
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Primary</Button>
                  <Button size="sm" variant="secondary">
                    Secondary
                  </Button>
                  <Button size="sm" variant="outline">
                    Outline
                  </Button>
                  <Button size="sm" variant="ghost">
                    Ghost
                  </Button>
                  <Button size="sm" variant="destructive">
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export const Dashboard = meta.story({
  render: () => <Specimen />,
})
