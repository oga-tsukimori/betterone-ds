import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Slider } from "@/components/ui/slider"

const meta = {
  title: "Forms & Inputs/Slider",
  component: Slider,
  tags: ["autodocs"],
} satisfies Meta<typeof Slider>
export default meta

type Story = StoryObj<ComponentProps<typeof Slider>>


export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
          <Slider {...args} defaultValue={50} aria-label="Volume" />
        </div>
  ),
}
