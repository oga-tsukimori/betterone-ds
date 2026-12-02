import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ToggleDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Toggle" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ToggleDemo />
  ),
}
