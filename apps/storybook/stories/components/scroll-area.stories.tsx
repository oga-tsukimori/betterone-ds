import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ScrollAreaDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Scroll Area" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ScrollAreaDemo />
  ),
}
