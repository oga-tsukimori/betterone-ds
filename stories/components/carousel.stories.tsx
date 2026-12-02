import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CarouselDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Carousel" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CarouselDemo />
  ),
}
