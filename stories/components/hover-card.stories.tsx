import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { HoverCardDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Hover Card" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <HoverCardDemo />
  ),
}
