import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

const meta = {
  title: "Chat/Bubble",
  component: Bubble,
  tags: ["autodocs"],
} satisfies Meta<typeof Bubble>
export default meta

type Story = StoryObj<ComponentProps<typeof Bubble>>


export const Default: Story = {
  render: (args) => (
    <BubbleGroup className="w-80"><Bubble {...args}><BubbleContent>Yes, 40 bags.</BubbleContent></Bubble></BubbleGroup>
  ),
}
