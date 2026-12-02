import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ProgressDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Progress" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ProgressDemo />
  ),
}
