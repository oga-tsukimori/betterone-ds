"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger } from "@/components/ui/popover"

export function DatePickerDemo() {
  return (
    <PopoverTrigger>
      <Button variant="outline">Pick a date</Button>
      <Popover className="w-auto p-0">
        <Calendar aria-label="Pick a date" />
      </Popover>
    </PopoverTrigger>
  )
}
