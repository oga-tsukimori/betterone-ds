import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DialogDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Dialog" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DialogDemo />
  ),
}
