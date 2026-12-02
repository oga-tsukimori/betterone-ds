import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { TooltipDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip"

const meta = { title: "Overlay & Feedback/Tooltip" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Hover me", content: "Add to cart", placement: "top", delay: 0 },
  argTypes: { trigger: { control: "text" }, content: { control: "text" }, placement: { control: "select", options: ["top", "bottom", "left", "right"] }, delay: { control: { type: "range", min: 0, max: 1500, step: 100 } } },
  render: ({ trigger, content, placement, delay }: PlaygroundArgs) => (
    <TooltipTrigger delay={delay}><Button variant="outline">{trigger}</Button><Tooltip placement={placement}>{content}</Tooltip></TooltipTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <TooltipDemo />
  ),
}
