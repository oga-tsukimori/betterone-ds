import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { DialogDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const meta = { title: "Overlay & Feedback/Dialog" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Close shift", title: "Close shift", description: "Count the cash in the drawer, then confirm.", confirm: "Confirm", isDismissable: true },
  argTypes: { trigger: { control: "text" }, title: { control: "text" }, description: { control: "text" }, confirm: { control: "text" }, isDismissable: { control: "boolean" } },
  render: ({ trigger, title, description, confirm, isDismissable }: PlaygroundArgs) => (
    <DialogTrigger>
      <Button variant="outline">{trigger}</Button>
      <Dialog isDismissable={isDismissable}>
        <DialogHeader><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription></DialogHeader>
        <DialogFooter><DialogClose>Cancel</DialogClose><DialogClose variant="default">{confirm}</DialogClose></DialogFooter>
      </Dialog>
    </DialogTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <DialogDemo />
  ),
}
