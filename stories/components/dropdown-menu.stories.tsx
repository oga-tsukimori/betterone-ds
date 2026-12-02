import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DropdownMenuDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Dropdown Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DropdownMenuDemo />
  ),
}
