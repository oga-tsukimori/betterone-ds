import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SonnerDemo } from "@/components/docs/demos"

const meta = { title: "Overlay & Feedback/Sonner" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SonnerDemo />
  ),
}
