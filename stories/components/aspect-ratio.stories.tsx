import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { AspectRatioDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Aspect Ratio" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AspectRatioDemo />
  ),
}
