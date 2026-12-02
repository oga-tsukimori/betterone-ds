import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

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
    <Switch {...args}>Notifications</Switch>
  ),
}
