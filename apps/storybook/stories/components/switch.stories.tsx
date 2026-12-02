import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Switch } from "@/components/ui/switch"

const meta = { title: "Forms & Inputs/Switch" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { children: "Notifications", size: "default", isDisabled: false, isSelected: undefined },
  argTypes: {
    children: { control: "text" },
    size: { control: "select", options: ["default", "sm"] },
    isDisabled: { control: "boolean" },
  },
  render: (args) => <Switch {...args} />,
}


export const Default: Story = {
  render: () => (
    <div className="flex gap-4">
      <Switch aria-label="On" defaultSelected /><Switch aria-label="Off" /><Switch aria-label="Disabled" isDisabled />
    </div>
  ),
}
