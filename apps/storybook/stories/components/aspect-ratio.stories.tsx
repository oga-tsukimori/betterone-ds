import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { AspectRatioDemo } from "@/components/docs/demos"
import { AspectRatio } from "@/components/ui/aspect-ratio"

const meta = { title: "Display & Data/Aspect Ratio" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { ratio: 1.78 },
  argTypes: { ratio: { control: { type: "range", min: 0.5, max: 3, step: 0.01 }, description: "Width / height" } },
  render: ({ ratio }: PlaygroundArgs) => (
    <div className="w-80"><AspectRatio ratio={ratio} className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">{ratio.toFixed(2)} : 1</AspectRatio></div>
  ),
}

export const Default: Story = {
  render: () => (
    <AspectRatioDemo />
  ),
}
