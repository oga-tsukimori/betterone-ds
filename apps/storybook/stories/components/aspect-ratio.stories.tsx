import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { AspectRatio } from "@/components/ui/aspect-ratio"

const meta = {
  title: "Display & Data/Aspect Ratio",
  component: AspectRatio,
  tags: ["autodocs"],
} satisfies Meta<typeof AspectRatio>
export default meta

type Story = StoryObj<ComponentProps<typeof AspectRatio>>


export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
          <AspectRatio {...args} ratio={16 / 9} className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
            16 : 9
          </AspectRatio>
        </div>
  ),
}
