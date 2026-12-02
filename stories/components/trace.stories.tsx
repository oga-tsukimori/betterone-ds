import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Trace, TraceDescription, TraceTitle } from "@/components/ui/trace"

const meta = { title: "Display & Data/Trace" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Trace className="w-96">
      <TraceTitle>Synced stock</TraceTitle><TraceDescription>24 products updated</TraceDescription>
    </Trace>
  ),
}
