import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

const meta = { title: "Display & Data/Empty" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { title: "No products yet", description: "Add your first product to start selling.", action: "Add product" },
  argTypes: { title: { control: "text" }, description: { control: "text" }, action: { control: "text" } },
  render: ({ title, description, action }: PlaygroundArgs) => (
    <Empty className="w-96 border">
      <EmptyHeader><EmptyTitle>{title}</EmptyTitle><EmptyDescription>{description}</EmptyDescription></EmptyHeader>
      <EmptyContent><Button>{action}</Button></EmptyContent>
    </Empty>
  ),
}

export const Default: Story = {
  render: () => (
    <Empty className="w-96 border">
      <EmptyHeader><EmptyTitle>No products yet</EmptyTitle><EmptyDescription>Add your first product to start selling.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button>Add product</Button></EmptyContent>
    </Empty>
  ),
}
