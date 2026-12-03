"use client"

import { ScrollArea } from "@/components/ui/scroll-area"

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-40 w-56 rounded-md border p-3 text-sm">
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="py-1">Product {i + 1}</div>
      ))}
    </ScrollArea>
  )
}
