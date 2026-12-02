import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Select, SelectItem, SelectList, SelectPopover, SelectTrigger, SelectValue } from "@/components/ui/select"

const meta = {
  title: "Forms & Inputs/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>
export default meta

type Story = StoryObj<ComponentProps<typeof Select>>


export const Default: Story = {
  render: (args) => (
    <Select {...args} aria-label="Team" className="w-64">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectPopover><SelectList>
            <SelectItem id="design">Design</SelectItem><SelectItem id="engineering">Engineering</SelectItem>
          </SelectList></SelectPopover>
        </Select>
  ),
}
