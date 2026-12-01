import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SheetDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Sheet" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SheetDemo />
  ),
}
