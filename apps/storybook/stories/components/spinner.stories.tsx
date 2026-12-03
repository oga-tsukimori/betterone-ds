import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "Overlay & Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
} satisfies Meta<typeof Spinner>
export default meta

type Story = StoryObj<ComponentProps<typeof Spinner>>


export const Default: Story = {
  render: (args) => (
    <Spinner {...args} />
  ),
}
