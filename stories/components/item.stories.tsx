import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const meta = { title: "Display & Data/Item" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Item variant="outline" className="w-96">
      <ItemContent><ItemTitle>Oat latte</ItemTitle><ItemDescription>48 in stock</ItemDescription></ItemContent>
      <ItemActions><Button size="sm" variant="outline">Edit</Button></ItemActions>
    </Item>
  ),
}
