"use client"

import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList aria-label="Commands">
        <CommandItem id="new">New order</CommandItem>
        <CommandItem id="stock">Check stock</CommandItem>
        <CommandItem id="report">Daily report</CommandItem>
      </CommandList>
    </Command>
  )
}
