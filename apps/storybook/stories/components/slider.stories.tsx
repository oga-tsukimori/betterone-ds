import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { SliderDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Slider" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SliderDemo />
  ),
}
