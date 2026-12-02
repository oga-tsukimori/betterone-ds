import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { FormDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Field" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FormDemo />
  ),
}
