"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="card" aria-label="Payment method" className="gap-4">
      <RadioGroupItem value="card">Card</RadioGroupItem>
      <RadioGroupItem value="cash">Cash</RadioGroupItem>
      <RadioGroupItem value="transfer">Bank transfer</RadioGroupItem>
    </RadioGroup>
  )
}
