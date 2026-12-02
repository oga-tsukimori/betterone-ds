import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"

const meta = { title: "Chat/Message Scroller" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-64 w-80 rounded-lg border">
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
