import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { AvatarDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Avatar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AvatarDemo />
  ),
}
