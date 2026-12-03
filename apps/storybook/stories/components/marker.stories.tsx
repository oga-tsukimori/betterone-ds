import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Marker, MarkerContent } from "@/components/ui/marker"

const meta = {
  title: "Display & Data/Marker",
  component: Marker,
  tags: ["autodocs"],
} satisfies Meta<typeof Marker>
export default meta

type Story = StoryObj<ComponentProps<typeof Marker>>


export const Default: Story = {
  render: (args) => (
    <Marker {...args} variant="separator" className="w-80"><MarkerContent>Today</MarkerContent></Marker>
  ),
}
