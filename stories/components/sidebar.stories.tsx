import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SidebarDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Sidebar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SidebarDemo />
  ),
}
