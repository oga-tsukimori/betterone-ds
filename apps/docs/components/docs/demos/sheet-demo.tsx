"use client"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetDemo() {
  return (
    <SheetTrigger>
      <Button variant="outline">Open sheet</Button>
      <Sheet>
        <SheetHeader>
          <SheetTitle>Order #1042</SheetTitle>
          <SheetDescription>3 items · Paid by card</SheetDescription>
        </SheetHeader>
        <div className="p-4">
          <SheetClose>Close</SheetClose>
        </div>
      </Sheet>
    </SheetTrigger>
  )
}
