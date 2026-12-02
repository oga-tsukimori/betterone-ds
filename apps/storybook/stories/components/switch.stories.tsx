import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

const meta = {
  title: "Forms & Inputs/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>
export default meta

type Story = StoryObj<ComponentProps<typeof Switch>>



export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-2"><Switch aria-label="Notifications" {...args} /><Label>Notifications</Label></div>
  ),
}
