import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { LabelDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Label" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <LabelDemo />
  ),
}
