import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

const meta = { title: "Overlay & Feedback/Alert Dialog" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Delete product", title: "Delete this product?", description: "This cannot be undone.", cancel: "Cancel", action: "Delete" },
  argTypes: { trigger: { control: "text" }, title: { control: "text" }, description: { control: "text" }, cancel: { control: "text" }, action: { control: "text" } },
  render: ({ trigger, title, description, cancel, action }: PlaygroundArgs) => (
    <AlertDialogTrigger>
      <Button variant="outline">{trigger}</Button>
      <AlertDialog>
        <AlertDialogHeader><AlertDialogTitle>{title}</AlertDialogTitle><AlertDialogDescription>{description}</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>{cancel}</AlertDialogCancel><AlertDialogAction>{action}</AlertDialogAction></AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <AlertDialogTrigger>
      <Button variant="outline">Delete product</Button>
      <AlertDialog>
        <AlertDialogHeader><AlertDialogTitle>Delete this product?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Delete</AlertDialogAction></AlertDialogFooter>
      </AlertDialog>
    </AlertDialogTrigger>
  ),
}
