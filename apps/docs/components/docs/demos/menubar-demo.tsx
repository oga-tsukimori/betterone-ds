"use client"

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function MenubarDemo() {
  return (
    <Menubar>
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
  )
}
