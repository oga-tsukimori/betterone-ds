import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

const meta = {
  title: "Overlay & Feedback/Sonner",
  component: Toaster,
  tags: ["autodocs"],
} satisfies Meta<typeof Toaster>
export default meta

type Story = StoryObj<ComponentProps<typeof Toaster>>


export const Default: Story = {
  render: (args) => (
    <><Toaster {...args} /><Button variant="outline" onPress={() => toast("Order saved", { description: "Order #1042 was saved." })}>Show toast</Button></>
  ),
}
