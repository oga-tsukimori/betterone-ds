import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SkeletonDemo } from "@/components/docs/demos"
import { Skeleton } from "@/components/ui/skeleton"

const meta = { title: "Display & Data/Skeleton" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { rounded: "full", size: 48, lines: 2 },
  argTypes: { rounded: { control: "inline-radio", options: ["none", "md", "full"] }, size: { control: { type: "range", min: 24, max: 96, step: 4 }, description: "Avatar size (px)" }, lines: { control: { type: "range", min: 1, max: 5, step: 1 } } },
  render: ({ rounded, size, lines }: PlaygroundArgs) => (
    <div className="flex items-center gap-4">
      <Skeleton style={{ width: size, height: size, borderRadius: rounded === "full" ? 9999 : rounded === "md" ? 8 : 0 }} />
      <div className="flex flex-col gap-2">{Array.from({ length: lines }, (_, i) => <Skeleton key={i} className="h-4" style={{ width: 192 - i * 24 }} />)}</div>
    </div>
  ),
}

export const Default: Story = {
  render: () => (
    <SkeletonDemo />
  ),
}
