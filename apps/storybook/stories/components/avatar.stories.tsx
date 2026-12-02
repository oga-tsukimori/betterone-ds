import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

const meta = {
  title: "Display & Data/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>
export default meta

type Story = StoryObj<ComponentProps<typeof Avatar>>


export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
          <Avatar {...args} size="sm"><AvatarFallback>AB</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
          <Avatar size="lg"><AvatarFallback>EF</AvatarFallback></Avatar>
          <AvatarGroup>
            <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>EF</AvatarFallback></Avatar>
          </AvatarGroup>
        </div>
  ),
}
