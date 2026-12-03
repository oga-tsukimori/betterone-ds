"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function DialogDemo() {
  return (
    <DialogTrigger>
      <Button variant="outline">Close shift</Button>
      <Dialog>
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
  )
}
