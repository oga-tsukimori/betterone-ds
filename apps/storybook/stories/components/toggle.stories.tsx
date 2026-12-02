import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ToggleDemo } from "@/components/docs/demos"
import { Toggle } from "@/components/ui/toggle"

const meta = { title: "Forms & Inputs/Toggle" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { children: "Toggle", variant: "default", size: "default", isDisabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["default", "sm", "lg"] },
    isDisabled: { control: "boolean" },
  },
  render: (args) => <Toggle {...args} />,
}


export const Default: Story = {
  render: () => (
    <ToggleDemo />
  ),
}
