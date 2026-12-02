import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Badge } from "@/components/ui/badge"

const meta = {
  title: "Display & Data/Badge",
  component: Badge,
  tags: ["autodocs"],
} satisfies Meta<typeof Badge>
export default meta

type Story = StoryObj<ComponentProps<typeof Badge>>

export const Default: Story = {
  render: (args) => (
    <Badge {...args}>Badge</Badge>
  ),
}



export const Variants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Default</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Error</Badge><Badge variant="success">Success</Badge>
    </div>
  ),
}
