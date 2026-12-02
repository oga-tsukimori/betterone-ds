import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ToggleGroupDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Toggle Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ToggleGroupDemo />
  ),
}
