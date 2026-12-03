import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"

const meta = {
  title: "Navigation/Menubar",
  component: Menubar,
  tags: ["autodocs"],
} satisfies Meta<typeof Menubar>
export default meta

type Story = StoryObj<ComponentProps<typeof Menubar>>


export const Default: Story = {
  render: (args) => (
    <Menubar {...args}>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent aria-label="File">
              <MenubarItem id="new">New order</MenubarItem>
              <MenubarItem id="print">Print receipt</MenubarItem>
              <MenubarSeparator />
              <MenubarItem id="close">Close shift</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent aria-label="View">
              <MenubarItem id="grid">Grid</MenubarItem>
              <MenubarItem id="list">List</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
  ),
}
