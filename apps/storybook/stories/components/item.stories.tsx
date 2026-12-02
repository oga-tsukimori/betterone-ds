import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

const meta = { title: "Display & Data/Item" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { variant: "outline", size: "default", title: "Oat latte", description: "48 in stock", action: "Edit" },
  argTypes: { variant: { control: "select", options: ["default", "outline", "muted"] }, size: { control: "select", options: ["default", "sm", "xs"] }, title: { control: "text" }, description: { control: "text" }, action: { control: "text" } },
  render: ({ title, description, action, ...args }: PlaygroundArgs) => (
    <Item className="w-96" {...args}>
      <ItemContent><ItemTitle>{title}</ItemTitle><ItemDescription>{description}</ItemDescription></ItemContent>
      <ItemActions><Button size="sm" variant="outline">{action}</Button></ItemActions>
    </Item>
  ),
}

export const Default: Story = {
  render: () => (
    <Item variant="outline" className="w-96">
      <ItemContent><ItemTitle>Oat latte</ItemTitle><ItemDescription>48 in stock</ItemDescription></ItemContent>
      <ItemActions><Button size="sm" variant="outline">Edit</Button></ItemActions>
    </Item>
  ),
}
