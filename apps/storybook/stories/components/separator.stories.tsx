import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Separator } from "@/components/ui/separator"

const meta = {
  title: "Display & Data/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>
export default meta

type Story = StoryObj<ComponentProps<typeof Separator>>


export const Default: Story = {
  render: (args) => (
    <div className="flex w-full max-w-sm flex-col gap-3 text-sm">
          <div className="font-medium">BetterOne</div>
          <Separator {...args} />
          <div className="flex h-5 items-center gap-3">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Components</span>
            <Separator orientation="vertical" />
            <span>Playground</span>
          </div>
        </div>
  ),
}
