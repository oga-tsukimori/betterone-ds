import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Skeleton } from "@/components/ui/skeleton"

const meta = {
  title: "Display & Data/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>
export default meta

type Story = StoryObj<ComponentProps<typeof Skeleton>>


export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
          <Skeleton {...args} className="size-12 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
  ),
}
