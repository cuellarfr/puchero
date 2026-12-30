import * as React from "react"
import {
  ChartNoAxesColumn,
  CircleAlert,
  FileText,
  Globe,
  Inbox,
  Settings,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
import { Separator } from "@/components/ui/separator"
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = preview.meta({
  title: "Foundations/Specimen",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `Every component on one screen, on \`--page\`. Use it to judge a change to the theme: switch light and dark, and compare it with the screenshot from before the change.`,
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
  { path: "/", visits: 412 },
  { path: "/blog/design-systems", visits: 268 },
  { path: "/work", visits: 157 },
  { path: "/about", visits: 64 },
]

const MENU = [
  { title: "Overview", icon: ChartNoAxesColumn, active: true },
  { title: "Pages", icon: FileText },
  { title: "Sources", icon: Globe },
]

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle>
          <p className="font-sans text-3xl font-semibold tabular-nums">
            {value}
          </p>
        </CardTitle>
      </CardHeader>
    </Card>
  )
}

function Specimen() {
  const [selected, setSelected] = React.useState("/blog/design-systems")
  return (
    <SidebarProvider className="min-h-svh">
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <span className="px-2 text-sm font-semibold group-data-[collapsible=icon]:hidden">
            puchero
          </span>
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
        <header className="flex h-12 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger />
          <Separator
            orientation="vertical"
            className="h-4 data-vertical:self-center"
          />
          <h1 className="font-heading text-2xl font-semibold">Overview</h1>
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
            <Button variant="outline" size="sm">
              Export
            </Button>
          </div>
        </header>

        <div className="flex flex-col gap-8 p-4">
          <Tabs defaultValue="all">
            <TabsList variant="line" aria-label="Device">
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

          <div className="grid grid-cols-4 gap-8">
            <Metric label="Visits" value="1,284" />
            <Metric label="Visitors" value="884" />
            <Metric label="Pages per visit" value="1.8" />
            <Card size="sm">
              <CardHeader>
                <CardDescription>Mobile</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={38}>
                  <ProgressLabel>Share of visits</ProgressLabel>
                  <ProgressValue />
                </Progress>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>
                  <h2>Visits per day</h2>
                </CardTitle>
                <CardDescription>Last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={chartConfig}
                  className="h-48 w-full"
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
              </CardContent>
            </Card>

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
          </div>

          <div className="grid grid-cols-3 gap-8">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>
                  <h2>Top pages</h2>
                </CardTitle>
                <CardAction>
                  <Button variant="link" size="sm">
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
                        <TableCell>
                          <Button
                            variant="link"
                            size="xs"
                            className="px-0"
                            aria-pressed={selected === page.path}
                            onClick={() => setSelected(page.path)}
                          >
                            {page.path}
                          </Button>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {page.visits}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-8">
              <Card>
                <CardContent>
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
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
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
      </SidebarInset>
    </SidebarProvider>
  )
}

export const Dashboard = meta.story({
  render: () => <Specimen />,
})
