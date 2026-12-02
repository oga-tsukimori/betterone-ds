import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Message, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"

const meta = { title: "Chat/Message" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { name: "Hnin Ei", text: "The delivery has arrived.", time: "18:50", variant: "muted" },
  argTypes: { name: { control: "text" }, text: { control: "text" }, time: { control: "text" }, variant: { control: "select", options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] } },
  render: ({ name, text, time, variant }: PlaygroundArgs) => (
    <Message className="w-80"><MessageContent><MessageHeader>{name}</MessageHeader><Bubble variant={variant}><BubbleContent>{text}</BubbleContent></Bubble><MessageFooter>{time}</MessageFooter></MessageContent></Message>
  ),
}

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
