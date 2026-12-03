import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Progress } from "@/components/ui/progress"

const meta = {
  title: "Display & Data/Progress",
  component: Progress,
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>
export default meta

type Story = StoryObj<ComponentProps<typeof Progress>>


export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
          <Progress {...args} value={60} aria-label="Upload progress" />
        </div>
  ),
}
