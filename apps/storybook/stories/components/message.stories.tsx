import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Message, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"

const meta = {
  title: "Chat/Message",
  component: Message,
  tags: ["autodocs"],
} satisfies Meta<typeof Message>
export default meta

type Story = StoryObj<ComponentProps<typeof Message>>


export const Default: Story = {
  render: (args) => (
    <Message {...args} className="w-80">
          <MessageContent>
            <MessageHeader>Hnin Ei</MessageHeader>
            <Bubble variant="muted"><BubbleContent>The delivery has arrived.</BubbleContent></Bubble>
            <MessageFooter>18:50</MessageFooter>
          </MessageContent>
        </Message>
  ),
}
