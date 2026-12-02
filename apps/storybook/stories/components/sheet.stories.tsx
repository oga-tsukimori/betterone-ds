import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const meta = {
  title: "Overlay & Feedback/Sheet",
  component: SheetTrigger,
  tags: ["autodocs"],
  // Props of the inner Sheet part, so they can be changed from Controls too.
  argTypes: {
    side: { control: "select", options: ["top", "right", "bottom", "left"], table: { category: "Sheet (inner part)" } },
    showCloseButton: { control: "boolean", table: { category: "Sheet (inner part)" } },
    isDismissable: { control: "boolean", table: { category: "Sheet (inner part)" } },
    isKeyboardDismissDisabled: { control: "boolean", table: { category: "Sheet (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof SheetTrigger> & InnerArgs>
export default meta

type InnerArgs = { side?: "top" | "right" | "bottom" | "left"; showCloseButton?: boolean; isDismissable?: boolean; isKeyboardDismissDisabled?: boolean }
type Story = StoryObj<ComponentProps<typeof SheetTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ side, showCloseButton, isDismissable, isKeyboardDismissDisabled, ...args }) => (
    <SheetTrigger {...args}>
          <Button variant="outline">Open sheet</Button>
          <Sheet side={side} showCloseButton={showCloseButton} isDismissable={isDismissable} isKeyboardDismissDisabled={isKeyboardDismissDisabled}>
            <SheetHeader>
              <SheetTitle>Order #1042</SheetTitle>
              <SheetDescription>3 items · Paid by card</SheetDescription>
            </SheetHeader>
            <div className="p-4">
              <SheetClose>Close</SheetClose>
            </div>
          </Sheet>
        </SheetTrigger>
  ),
}
