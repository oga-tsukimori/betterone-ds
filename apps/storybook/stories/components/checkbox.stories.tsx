import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Forms & Inputs/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>
export default meta

type Story = StoryObj<ComponentProps<typeof Checkbox>>



export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-2"><Checkbox id="terms" aria-label="Accept terms" {...args} /><Label htmlFor="terms">Accept terms</Label></div>
  ),
}
