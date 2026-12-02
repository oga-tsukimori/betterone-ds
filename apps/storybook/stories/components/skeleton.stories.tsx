import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SkeletonDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Skeleton" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SkeletonDemo />
  ),
}
