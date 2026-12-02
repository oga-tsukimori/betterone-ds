import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { ScrollAreaDemo } from "@/components/docs/demos"
import { ScrollArea } from "@/components/ui/scroll-area"

const meta = { title: "Display & Data/Scroll Area" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { items: 14, width: 224, height: 160 },
  argTypes: { items: { control: { type: "range", min: 1, max: 40, step: 1 } }, width: { control: { type: "range", min: 120, max: 400, step: 8 } }, height: { control: { type: "range", min: 80, max: 320, step: 8 } } },
  render: ({ items, width, height }: PlaygroundArgs) => (
    <ScrollArea className="rounded-md border p-3 text-sm" style={{ width, height }}>{Array.from({ length: items }, (_, i) => <div key={i} className="py-1">Product {i + 1}</div>)}</ScrollArea>
  ),
}

export const Default: Story = {
  render: () => (
    <ScrollAreaDemo />
  ),
}
