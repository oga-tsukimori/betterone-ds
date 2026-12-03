import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { DirectionProvider } from "@/components/ui/direction"
import { Button } from "@/components/ui/button"

const meta = {
  title: "Layout/Direction",
  component: DirectionProvider,
  tags: ["autodocs"],
} satisfies Meta<typeof DirectionProvider>
export default meta

type Story = StoryObj<ComponentProps<typeof DirectionProvider>>

export const Default: Story = {
  render: (args) => (
    <DirectionProvider {...args} direction="rtl">
          <div dir="rtl" className="flex w-64 gap-2"><Button>First</Button><Button variant="outline">Second</Button></div>
        </DirectionProvider>
  ),
}


export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex w-64 gap-2"><Button>First</Button><Button variant="outline">Second</Button></div>
    </DirectionProvider>
  ),
}
