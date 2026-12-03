"use client"

import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardTrigger } from "@/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <HoverCardTrigger>
      <Button variant="link">@betterone</Button>
      <HoverCard className="w-64 p-4 text-sm">
        BetterOne is the design system behind POS, Inventory and Store.
      </HoverCard>
    </HoverCardTrigger>
  )
}
