import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"

const meta = {
  title: "Navigation/Sidebar",
  component: SidebarProvider,
  tags: ["autodocs"],
} satisfies Meta<typeof SidebarProvider>
export default meta

type Story = StoryObj<ComponentProps<typeof SidebarProvider>>


export const Default: Story = {
  render: (args) => (
    <SidebarProvider {...args} className="min-h-0 w-full max-w-xs">
          <Sidebar collapsible="none" className="h-72 rounded-lg border">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Inventory</SidebarGroupLabel>
                <SidebarMenu>
                  <SidebarMenuItem><SidebarMenuButton isActive>Products</SidebarMenuButton></SidebarMenuItem>
                  <SidebarMenuItem><SidebarMenuButton>Stock counts</SidebarMenuButton></SidebarMenuItem>
                  <SidebarMenuItem><SidebarMenuButton>Suppliers</SidebarMenuButton></SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
  ),
}
