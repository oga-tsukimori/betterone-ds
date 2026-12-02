import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Trace, TraceDescription, TraceTitle } from "@/components/ui/trace"

const meta = {
  title: "Display & Data/Trace",
  component: Trace,
  tags: ["autodocs"],
} satisfies Meta<typeof Trace>
export default meta

type Story = StoryObj<ComponentProps<typeof Trace>>


export const Default: Story = {
  render: (args) => (
    <Trace {...args} className="w-96">
          <TraceTitle>Synced stock</TraceTitle><TraceDescription>24 products updated</TraceDescription>
        </Trace>
  ),
}
