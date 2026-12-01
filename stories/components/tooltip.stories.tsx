import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TooltipDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Tooltip" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <TooltipDemo />
  ),
}
