"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

export function SonnerDemo() {
  return (
    <>
      <Toaster />
      <Button variant="outline" onPress={() => toast("Order saved", { description: "Order #1042 was saved." })}>
        Show toast
      </Button>
    </>
  )
}
