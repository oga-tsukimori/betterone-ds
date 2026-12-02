import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Kbd, KbdGroup } from "@/components/ui/kbd"

const meta = {
  title: "Display & Data/Kbd",
  component: Kbd,
  tags: ["autodocs"],
} satisfies Meta<typeof Kbd>
export default meta

type Story = StoryObj<ComponentProps<typeof Kbd>>


export const Default: Story = {
  render: (args) => (
    <KbdGroup><Kbd {...args}>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
  ),
}
