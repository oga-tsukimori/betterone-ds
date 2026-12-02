import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SheetDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const meta = { title: "Overlay & Feedback/Sheet" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Open sheet", title: "Order #1042", description: "3 items · Paid by card", side: "right" },
  argTypes: { trigger: { control: "text" }, title: { control: "text" }, description: { control: "text" }, side: { control: "inline-radio", options: ["top", "right", "bottom", "left"] } },
  render: ({ trigger, title, description, side }: PlaygroundArgs) => (
    <SheetTrigger><Button variant="outline">{trigger}</Button><Sheet side={side}><SheetHeader><SheetTitle>{title}</SheetTitle><SheetDescription>{description}</SheetDescription></SheetHeader><div className="p-4"><SheetClose>Close</SheetClose></div></Sheet></SheetTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <SheetDemo />
  ),
}
