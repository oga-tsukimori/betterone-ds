import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"

const meta = {
  title: "Chat/Message Scroller",
  component: MessageScroller,
  tags: ["autodocs"],
} satisfies Meta<typeof MessageScroller>
export default meta

type Story = StoryObj<ComponentProps<typeof MessageScroller>>


export const Default: Story = {
  render: (args) => (
    <MessageScrollerProvider>
          <MessageScroller {...args} className="h-64 w-80 rounded-lg border">
            <MessageScrollerViewport>
              <MessageScrollerContent className="p-3">
                {Array.from({ length: 20 }, (_, i) => <MessageScrollerItem key={i} messageId={String(i)}><p className="text-sm">Message {i + 1}</p></MessageScrollerItem>)}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
  ),
}
