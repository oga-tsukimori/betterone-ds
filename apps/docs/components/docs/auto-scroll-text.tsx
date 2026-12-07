"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

// One line of text that slides back and forth only when it does not fit.
// With reduced motion it stays still and can be scrolled by hand.
export function AutoScrollText({ children, className }: { children: React.ReactNode; className?: string }) {
  const box = React.useRef<HTMLSpanElement>(null)
  const text = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const outer = box.current
    const inner = text.current
    if (!outer || !inner) return
    let animation: Animation | undefined
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      animation?.cancel()
      const hidden = inner.offsetWidth - outer.clientWidth
      if (hidden <= 1 || reduced.matches) return
      // About 30px per second, with a pause at each end.
      animation = inner.animate(
        [
          { transform: "translateX(0)", offset: 0 },
          { transform: "translateX(0)", offset: 0.15 },
          { transform: `translateX(-${hidden}px)`, offset: 0.85 },
          { transform: `translateX(-${hidden}px)`, offset: 1 },
        ],
        { duration: Math.max(4000, (hidden / 30) * 1000), iterations: Infinity, direction: "alternate" }
      )
    }
    const observer = new ResizeObserver(update)
    observer.observe(outer)
    observer.observe(inner)
    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [])

  return (
    <span ref={box} className={cn("block min-w-0 overflow-hidden whitespace-nowrap motion-reduce:overflow-x-auto", className)}>
      <span ref={text} className="inline-block">
        {children}
      </span>
    </span>
  )
}
