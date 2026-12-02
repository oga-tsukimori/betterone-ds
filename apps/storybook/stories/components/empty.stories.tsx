import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

const meta = {
  title: "Display & Data/Empty",
  component: Empty,
  tags: ["autodocs"],
} satisfies Meta<typeof Empty>
export default meta

type Story = StoryObj<ComponentProps<typeof Empty>>


export const Default: Story = {
  render: (args) => (
    <Empty {...args} className="w-96 border">
          <EmptyHeader><EmptyTitle>No products yet</EmptyTitle><EmptyDescription>Add your first product to start selling.</EmptyDescription></EmptyHeader>
          <EmptyContent><Button>Add product</Button></EmptyContent>
        </Empty>
  ),
}
