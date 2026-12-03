import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>
export default meta

type Story = StoryObj<ComponentProps<typeof Tabs>>


export const Default: Story = {
  render: (args) => (
    <Tabs {...args} defaultSelectedKey="account" className="w-96">
          <TabsList aria-label="Settings"><TabsTrigger id="account">Account</TabsTrigger><TabsTrigger id="team">Team</TabsTrigger></TabsList>
          <TabsContent id="account" className="pt-3">Account settings.</TabsContent>
          <TabsContent id="team" className="pt-3">Manage your team.</TabsContent>
        </Tabs>
  ),
}
