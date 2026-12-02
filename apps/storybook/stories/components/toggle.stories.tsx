import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Toggle } from "@/components/ui/toggle"

const meta = {
  title: "Forms & Inputs/Toggle",
  component: Toggle,
  tags: ["autodocs"],
} satisfies Meta<typeof Toggle>
export default meta

type Story = StoryObj<ComponentProps<typeof Toggle>>



export const Default: Story = {
  render: (args) => (
    <div className="flex gap-2">
          <Toggle {...args} aria-label="Bold" variant="outline">Bold</Toggle>
          <Toggle aria-label="Italic">Italic</Toggle>
        </div>
  ),
}
