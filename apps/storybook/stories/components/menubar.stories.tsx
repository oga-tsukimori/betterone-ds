import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { MenubarDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Menubar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <MenubarDemo />
  ),
}
