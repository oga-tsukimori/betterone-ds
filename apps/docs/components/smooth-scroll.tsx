"use client"

import * as React from "react"
import type { LenisOptions } from "lenis"
import { ReactLenis } from "lenis/react"

const lenisOptions: LenisOptions = {
  autoRaf: true,
  anchors: true,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
  autoToggle: true,
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  )
}
