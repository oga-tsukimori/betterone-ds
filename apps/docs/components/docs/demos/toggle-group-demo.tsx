"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup aria-label="Text alignment" selectionMode="single" defaultSelectedKeys={["left"]} variant="outline">
      <ToggleGroupItem id="left">Left</ToggleGroupItem>
      <ToggleGroupItem id="center">Center</ToggleGroupItem>
      <ToggleGroupItem id="right">Right</ToggleGroupItem>
    </ToggleGroup>
  )
}
