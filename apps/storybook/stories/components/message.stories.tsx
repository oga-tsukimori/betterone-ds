import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Message, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"

const meta = { title: "Chat/Message" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Message className="w-80">
      <MessageContent>
        <MessageHeader>Hnin Ei</MessageHeader>
        <Bubble variant="muted"><BubbleContent>The delivery has arrived.</BubbleContent></Bubble>
        <MessageFooter>18:50</MessageFooter>
      </MessageContent>
    </Message>
  ),
}
