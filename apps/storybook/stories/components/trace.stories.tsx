import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Trace, TraceDescription, TraceTitle } from "@/components/ui/trace"

const meta = { title: "Display & Data/Trace" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { title: "Synced stock", description: "24 products updated" },
  argTypes: { title: { control: "text" }, description: { control: "text" } },
  render: ({ title, description }: PlaygroundArgs) => (
    <Trace className="w-96"><TraceTitle>{title}</TraceTitle><TraceDescription>{description}</TraceDescription></Trace>
  ),
}

export const Default: Story = {
  render: () => (
    <Trace className="w-96">
      <TraceTitle>Synced stock</TraceTitle><TraceDescription>24 products updated</TraceDescription>
    </Trace>
  ),
}
