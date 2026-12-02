import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DrawerDemo } from "@/components/docs/drawer-demo"

const meta = { title: "Overlay & Feedback/Drawer" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DrawerDemo />
  ),
}
