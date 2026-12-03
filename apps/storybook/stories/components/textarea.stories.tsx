import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "Forms & Inputs/Textarea",
  component: Textarea,
  tags: ["autodocs"],
} satisfies Meta<typeof Textarea>
export default meta

type Story = StoryObj<ComponentProps<typeof Textarea>>



export const Default: Story = {
  render: (args) => (
    <Textarea aria-label="Message" placeholder="Type your message here." className="max-w-sm" {...args} />
  ),
}
