"use client"

import { Toggle } from "@/components/ui/toggle"

export function ToggleDemo() {
  return (
    <div className="flex gap-2">
      <Toggle aria-label="Bold" variant="outline">Bold</Toggle>
      <Toggle aria-label="Italic">Italic</Toggle>
    </div>
  )
}
