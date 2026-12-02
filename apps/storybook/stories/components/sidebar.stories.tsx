import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SidebarDemo } from "@/components/docs/demos"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"

const meta = { title: "Navigation/Sidebar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { group: "Inventory", items: "Products, Stock counts, Suppliers", active: "Products" },
  argTypes: { group: { control: "text" }, items: { control: "text", description: "Comma separated items" }, active: { control: "text" } },
  render: ({ group, items, active }: PlaygroundArgs) => (
    <SidebarProvider className="min-h-0 w-64">
      <Sidebar collapsible="none" className="h-72 rounded-lg border"><SidebarContent><SidebarGroup>
        <SidebarGroupLabel>{group}</SidebarGroupLabel>
        <SidebarMenu>{String(items).split(",").map((x) => x.trim()).filter(Boolean).map((i) => <SidebarMenuItem key={i}><SidebarMenuButton isActive={i === active}>{i}</SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu>
      </SidebarGroup></SidebarContent></Sidebar>
    </SidebarProvider>
  ),
}

export const Default: Story = {
  render: () => (
    <SidebarDemo />
  ),
}
