import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { buttonVariants } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

const meta = {
  title: "Overlay & Feedback/Drawer",
  component: Drawer,
  tags: ["autodocs"],
} satisfies Meta<typeof Drawer>
export default meta

type Story = StoryObj<ComponentProps<typeof Drawer>>


export const Default: Story = {
  render: (args) => (
    <Drawer {...args}>
          <DrawerTrigger className={buttonVariants({ variant: "outline" })}>Open drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader><DrawerTitle>Edit stock</DrawerTitle><DrawerDescription>Update the count for this product.</DrawerDescription></DrawerHeader>
            <DrawerFooter><DrawerClose className={buttonVariants({ variant: "outline" })}>Cancel</DrawerClose></DrawerFooter>
          </DrawerContent>
        </Drawer>
  ),
}
