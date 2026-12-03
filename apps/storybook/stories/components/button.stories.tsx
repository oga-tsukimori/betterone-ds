import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { Plus } from "@phosphor-icons/react"

const meta = {
  title: "Forms & Inputs/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Button" },
  argTypes: { children: { control: "text", description: "Button label" } },
} satisfies Meta<typeof Button>
export default meta

type Story = StoryObj<ComponentProps<typeof Button>>


export const Default: Story = {}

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
