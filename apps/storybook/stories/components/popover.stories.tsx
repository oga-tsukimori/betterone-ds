import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { PopoverDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Popover, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

const meta = { title: "Overlay & Feedback/Popover" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Open popover", title: "Dimensions", description: "Set the size of the label.", placement: "bottom" },
  argTypes: { trigger: { control: "text" }, title: { control: "text" }, description: { control: "text" }, placement: { control: "select", options: ["bottom", "top", "left", "right"] } },
  render: ({ trigger, title, description, placement }: PlaygroundArgs) => (
    <PopoverTrigger><Button variant="outline">{trigger}</Button><Popover placement={placement}><PopoverHeader><PopoverTitle>{title}</PopoverTitle><PopoverDescription>{description}</PopoverDescription></PopoverHeader></Popover></PopoverTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <PopoverDemo />
  ),
}
