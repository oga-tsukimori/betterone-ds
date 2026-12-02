import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { HoverCardDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardTrigger } from "@/components/ui/hover-card"

const meta = { title: "Overlay & Feedback/Hover Card" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "@betterone", content: "BetterOne is the design system behind POS, Inventory and Store.", placement: "bottom" },
  argTypes: { trigger: { control: "text" }, content: { control: "text" }, placement: { control: "select", options: ["bottom", "top", "left", "right"] } },
  render: ({ trigger, content, placement }: PlaygroundArgs) => (
    <HoverCardTrigger><Button variant="link">{trigger}</Button><HoverCard placement={placement} className="w-64 p-4 text-sm">{content}</HoverCard></HoverCardTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <HoverCardDemo />
  ),
}
