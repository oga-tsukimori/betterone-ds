import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

const meta = { title: "Display & Data/Empty" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Empty className="w-96 border">
      <EmptyHeader><EmptyTitle>No products yet</EmptyTitle><EmptyDescription>Add your first product to start selling.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button>Add product</Button></EmptyContent>
    </Empty>
  ),
}
