"use client"

import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={50} aria-label="Volume" />
    </div>
  )
}
