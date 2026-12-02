import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { ProgressDemo } from "@/components/docs/demos"
import { Progress } from "@/components/ui/progress"

const meta = { title: "Display & Data/Progress" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { value: 60, isIndeterminate: false },
  argTypes: { value: { control: { type: "range", min: 0, max: 100, step: 1 } }, isIndeterminate: { control: "boolean" } },
  render: ({ value, isIndeterminate }: PlaygroundArgs) => <div className="w-80"><Progress value={value} isIndeterminate={isIndeterminate} aria-label="Upload progress" /></div>,
}

export const Default: Story = {
  render: () => (
    <ProgressDemo />
  ),
}
