import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CommandDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Command" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CommandDemo />
  ),
}
