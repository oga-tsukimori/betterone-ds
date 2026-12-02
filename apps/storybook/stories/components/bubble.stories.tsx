import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

const meta = { title: "Chat/Bubble" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { variant: "default", text: "Yes, 40 bags." },
  argTypes: { variant: { control: "select", options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] }, text: { control: "text" } },
  render: ({ text, ...args }: PlaygroundArgs) => (
    <BubbleGroup className="w-80">
      <Bubble {...args}><BubbleContent>{text}</BubbleContent></Bubble>
    </BubbleGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <BubbleGroup className="w-80">
      <Bubble variant="muted"><BubbleContent>Is the rice in stock?</BubbleContent></Bubble>
      <Bubble><BubbleContent>Yes, 40 bags.</BubbleContent></Bubble>
    </BubbleGroup>
  ),
}
