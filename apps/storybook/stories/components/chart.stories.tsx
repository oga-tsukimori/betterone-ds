import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { ChartDemo } from "@/components/docs/chart-demo"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const meta = { title: "Display & Data/Chart" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

const chartData = [
  { day: "Mon", orders: 60 }, { day: "Tue", orders: 90 }, { day: "Wed", orders: 72 }, { day: "Thu", orders: 120 },
  { day: "Fri", orders: 140 }, { day: "Sat", orders: 104 }, { day: "Sun", orders: 48 },
]

export const Playground: StoryObj = {
  args: { type: "bar", color: "--chart-2", grid: true, days: 7 },
  argTypes: { type: { control: "inline-radio", options: ["bar", "line"] }, color: { control: "select", options: ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--primary"] }, grid: { control: "boolean" }, days: { control: { type: "range", min: 3, max: 7, step: 1 } } },
  render: ({ type, color, grid, days }: PlaygroundArgs) => {
    const config = { orders: { label: "Orders", color: `var(${color})` } } satisfies ChartConfig
    const data = chartData.slice(0, days)
    return (
      <ChartContainer config={config} className="h-48 w-96">
        {type === "bar" ? (
          <BarChart data={data}>{grid ? <CartesianGrid vertical={false} /> : null}<XAxis dataKey="day" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Bar dataKey="orders" fill="var(--color-orders)" radius={4} /></BarChart>
        ) : (
          <LineChart data={data}>{grid ? <CartesianGrid vertical={false} /> : null}<XAxis dataKey="day" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Line dataKey="orders" stroke="var(--color-orders)" strokeWidth={2} dot={false} /></LineChart>
        )}
      </ChartContainer>
    )
  },
}

export const Default: Story = {
  render: () => (
    <ChartDemo />
  ),
}
