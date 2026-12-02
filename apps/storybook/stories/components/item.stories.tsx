import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const meta = {
  title: "Display & Data/Item",
  component: Item,
  tags: ["autodocs"],
} satisfies Meta<typeof Item>
export default meta

type Story = StoryObj<ComponentProps<typeof Item>>


export const Default: Story = {
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
          <ItemContent><ItemTitle>Oat latte</ItemTitle><ItemDescription>48 in stock</ItemDescription></ItemContent>
          <ItemActions><Button size="sm" variant="outline">Edit</Button></ItemActions>
        </Item>
  ),
}
