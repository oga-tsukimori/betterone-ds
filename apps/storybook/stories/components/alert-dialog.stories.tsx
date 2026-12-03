import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

const meta = {
  title: "Overlay & Feedback/Alert Dialog",
  component: AlertDialogTrigger,
  tags: ["autodocs"],
  // Props of the inner AlertDialog part, so they can be changed from Controls too.
  argTypes: {
    size: { control: "inline-radio", options: ["default", "sm"], table: { category: "AlertDialog (inner part)" } },
    isKeyboardDismissDisabled: { control: "boolean", table: { category: "AlertDialog (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof AlertDialogTrigger> & InnerArgs>
export default meta

type InnerArgs = { size?: "default" | "sm"; isKeyboardDismissDisabled?: boolean }
type Story = StoryObj<ComponentProps<typeof AlertDialogTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ size, isKeyboardDismissDisabled, ...args }) => (
    <AlertDialogTrigger {...args}>
          <Button variant="outline">Delete product</Button>
          <AlertDialog size={size} isKeyboardDismissDisabled={isKeyboardDismissDisabled}>
            <AlertDialogHeader><AlertDialogTitle>Delete this product?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Delete</AlertDialogAction></AlertDialogFooter>
          </AlertDialog>
        </AlertDialogTrigger>
  ),
}
