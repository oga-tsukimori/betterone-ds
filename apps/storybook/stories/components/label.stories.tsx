import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Forms & Inputs/Label",
  component: Label,
  tags: ["autodocs"],
} satisfies Meta<typeof Label>
export default meta

type Story = StoryObj<ComponentProps<typeof Label>>


export const Default: Story = {
  render: (args) => (
    <div className="flex w-full max-w-sm flex-col gap-2">
          <Label {...args} htmlFor="demo-email">Email</Label>
          <Input id="demo-email" type="email" placeholder="you@store.com" />
        </div>
  ),
}
