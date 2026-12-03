"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DropdownMenuDemo() {
  return (
    <DropdownMenuTrigger>
      <Button variant="outline">Open menu</Button>
      <DropdownMenu aria-label="Account">
        <DropdownMenuItem id="profile">Profile</DropdownMenuItem>
        <DropdownMenuItem id="billing">Billing</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem id="logout" variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  )
}
