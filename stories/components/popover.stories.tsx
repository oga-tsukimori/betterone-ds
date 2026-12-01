import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { PopoverDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Popover" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <PopoverDemo />
  ),
}
