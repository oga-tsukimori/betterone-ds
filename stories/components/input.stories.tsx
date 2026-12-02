import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = { title: "Forms & Inputs/Input" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid w-80 gap-4">
      <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="you@example.com" /></div>
      <Input aria-label="Disabled" placeholder="Not editable" disabled />
      <Input aria-label="Invalid" defaultValue="wrong value" aria-invalid />
    </div>
  ),
}
