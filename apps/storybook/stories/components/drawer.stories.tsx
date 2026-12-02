import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { DrawerDemo } from "@/components/docs/drawer-demo"
import { buttonVariants } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

const meta = { title: "Overlay & Feedback/Drawer" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Open drawer", title: "Edit stock", description: "Update the count for this product.", swipeDirection: "down", showSwipeHandle: false },
  argTypes: { trigger: { control: "text" }, title: { control: "text" }, description: { control: "text" }, swipeDirection: { control: "select", options: ["down", "up", "left", "right"] }, showSwipeHandle: { control: "boolean" } },
  render: ({ trigger, title, description, swipeDirection, showSwipeHandle }: PlaygroundArgs) => (
    <Drawer swipeDirection={swipeDirection} showSwipeHandle={showSwipeHandle}>
      <DrawerTrigger className={buttonVariants({ variant: "outline" })}>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader><DrawerTitle>{title}</DrawerTitle><DrawerDescription>{description}</DrawerDescription></DrawerHeader>
        <DrawerFooter><DrawerClose className={buttonVariants({ variant: "outline" })}>Cancel</DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const Default: Story = {
  render: () => (
    <DrawerDemo />
  ),
}
