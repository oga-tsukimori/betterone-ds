import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ChartDemo } from "@/components/docs/chart-demo"

const meta = { title: "Display & Data/Chart" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ChartDemo />
  ),
}
