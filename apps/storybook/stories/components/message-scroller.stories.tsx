import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"

const meta = { title: "Chat/Message Scroller" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { count: 20, height: 256 },
  argTypes: { count: { control: { type: "range", min: 3, max: 60, step: 1 } }, height: { control: { type: "range", min: 120, max: 400, step: 8 } } },
  render: ({ count, height }: PlaygroundArgs) => (
    <MessageScrollerProvider key={count}>
      <MessageScroller className="w-80 rounded-lg border" style={{ height }}><MessageScrollerViewport><MessageScrollerContent className="p-3">
        {Array.from({ length: count }, (_, i) => <MessageScrollerItem key={i} messageId={String(i)}><p className="text-sm">Message {i + 1}</p></MessageScrollerItem>)}
      </MessageScrollerContent></MessageScrollerViewport><MessageScrollerButton /></MessageScroller>
    </MessageScrollerProvider>
  ),
}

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
