import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

const meta = { title: "Chat/Bubble" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <BubbleGroup className="w-80">
      <Bubble variant="muted"><BubbleContent>Is the rice in stock?</BubbleContent></Bubble>
      <Bubble><BubbleContent>Yes, 40 bags.</BubbleContent></Bubble>
    </BubbleGroup>
  ),
}
