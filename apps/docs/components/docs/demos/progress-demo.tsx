"use client"

import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={60} aria-label="Upload progress" />
    </div>
  )
}
