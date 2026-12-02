import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const meta = {
  title: "Forms & Inputs/Toggle Group",
  component: ToggleGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ToggleGroup>
export default meta

type Story = StoryObj<ComponentProps<typeof ToggleGroup>>


export const Default: Story = {
  render: (args) => (
    <ToggleGroup {...args} aria-label="Text alignment" selectionMode="single" defaultSelectedKeys={["left"]} variant="outline">
          <ToggleGroupItem id="left">Left</ToggleGroupItem>
          <ToggleGroupItem id="center">Center</ToggleGroupItem>
          <ToggleGroupItem id="right">Right</ToggleGroupItem>
        </ToggleGroup>
  ),
}
