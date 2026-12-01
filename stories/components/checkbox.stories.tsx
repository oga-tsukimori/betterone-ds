import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = { title: "Forms & Inputs/Checkbox" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid gap-3">
      <div className="flex items-center gap-2"><Checkbox id="terms" defaultSelected aria-label="Accept terms" /><Label htmlFor="terms">Accept terms</Label></div>
      <div className="flex items-center gap-2"><Checkbox id="off" isDisabled aria-label="Not available" /><Label htmlFor="off">Not available</Label></div>
    </div>
  ),
}
