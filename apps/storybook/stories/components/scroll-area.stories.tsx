import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { ScrollArea } from "@/components/ui/scroll-area"

const meta = {
  title: "Display & Data/Scroll Area",
  component: ScrollArea,
  tags: ["autodocs"],
} satisfies Meta<typeof ScrollArea>
export default meta

type Story = StoryObj<ComponentProps<typeof ScrollArea>>


export const Default: Story = {
  render: (args) => (
    <ScrollArea {...args} className="h-40 w-56 rounded-md border p-3 text-sm">
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} className="py-1">Product {i + 1}</div>
          ))}
        </ScrollArea>
  ),
}
