import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

const meta = {
  title: "Navigation/Command",
  component: Command,
  tags: ["autodocs"],
} satisfies Meta<typeof Command>
export default meta

type Story = StoryObj<ComponentProps<typeof Command>>


export const Default: Story = {
  render: (args) => (
    <Command {...args} className="max-w-sm rounded-lg border">
          <CommandInput placeholder="Type a command or search…" />
          <CommandList aria-label="Commands">
            <CommandItem id="new">New order</CommandItem>
            <CommandItem id="stock">Check stock</CommandItem>
            <CommandItem id="report">Daily report</CommandItem>
          </CommandList>
        </Command>
  ),
}
