import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const meta = {
  title: "Display & Data/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
} satisfies Meta<typeof ChartContainer>
export default meta

type Story = StoryObj<ComponentProps<typeof ChartContainer>>

const chartData = [
  { day: "Mon", orders: 60 }, { day: "Tue", orders: 90 }, { day: "Wed", orders: 72 }, { day: "Thu", orders: 120 },
  { day: "Fri", orders: 140 }, { day: "Sat", orders: 104 }, { day: "Sun", orders: 48 },
]



export const Default: Story = {
  render: (args) => (
    <ChartContainer {...args} config={{ orders: { label: "Orders", color: "var(--chart-2)" } }} className="h-48 w-96">
          <BarChart data={chartData}><CartesianGrid vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Bar dataKey="orders" fill="var(--color-orders)" radius={4} /></BarChart>
        </ChartContainer>
  ),
}
