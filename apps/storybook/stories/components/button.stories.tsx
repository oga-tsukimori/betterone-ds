import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Plus } from "@phosphor-icons/react"

const meta = { title: "Forms & Inputs/Button" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { children: "Button", variant: "default", size: "default", isDisabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["default", "secondary", "outline", "ghost", "destructive", "link"] },
    size: { control: "select", options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"] },
    isDisabled: { control: "boolean" },
  },
  render: (args) => <Button {...args} />,
}


export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["default","secondary","outline","ghost","destructive","link"] as const).map((v) => <Button key={v} variant={v}>{v}</Button>)}
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button><Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add"><Plus /></Button>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Button isDisabled>Disabled</Button>
  ),
}
