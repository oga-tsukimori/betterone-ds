import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Forms & Inputs/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>
export default meta

type Story = StoryObj<ComponentProps<typeof Input>>



export const Default: Story = {
  render: (args) => (
    <div className="w-72"><Input aria-label="Input" placeholder="Type here" {...args} /></div>
  ),
}
