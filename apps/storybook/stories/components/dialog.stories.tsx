import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const meta = {
  title: "Overlay & Feedback/Dialog",
  component: DialogTrigger,
  tags: ["autodocs"],
  // Props of the inner Dialog part, so they can be changed from Controls too.
  argTypes: {
    showCloseButton: { control: "boolean", table: { category: "Dialog (inner part)" } },
    isDismissable: { control: "boolean", table: { category: "Dialog (inner part)" } },
    isKeyboardDismissDisabled: { control: "boolean", table: { category: "Dialog (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof DialogTrigger> & InnerArgs>
export default meta

type InnerArgs = { showCloseButton?: boolean; isDismissable?: boolean; isKeyboardDismissDisabled?: boolean }
type Story = StoryObj<ComponentProps<typeof DialogTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ showCloseButton, isDismissable, isKeyboardDismissDisabled, ...args }) => (
    <DialogTrigger {...args}>
          <Button variant="outline">Close shift</Button>
          <Dialog showCloseButton={showCloseButton} isDismissable={isDismissable} isKeyboardDismissDisabled={isKeyboardDismissDisabled}>
            <DialogHeader>
              <DialogTitle>Close shift</DialogTitle>
              <DialogDescription>Count the cash in the drawer, then confirm.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <DialogClose variant="default">Confirm</DialogClose>
            </DialogFooter>
          </Dialog>
        </DialogTrigger>
  ),
}
