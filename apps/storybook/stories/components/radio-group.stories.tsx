import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { RadioGroupDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Radio Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <RadioGroupDemo />
  ),
}
