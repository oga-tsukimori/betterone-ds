import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Select, SelectItem, SelectList, SelectPopover, SelectTrigger, SelectValue } from "@/components/ui/select"

const meta = { title: "Forms & Inputs/Select" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Select aria-label="Team" className="w-64">
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectPopover><SelectList>
        <SelectItem id="design">Design</SelectItem><SelectItem id="engineering">Engineering</SelectItem>
      </SelectList></SelectPopover>
    </Select>
  ),
}
