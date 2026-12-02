import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SeparatorDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Separator" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SeparatorDemo />
  ),
}
