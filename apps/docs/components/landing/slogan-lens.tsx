"use client"

import * as React from "react"

/**
 * Oversized footer slogan with a "lens" that reveals dark ink under the pointer, as on betterone.work.
 * The lens stretches with speed, nudges nearby letters, and sweeps across once when first seen.
 * With reduced motion only the faint slogan shows.
 */
export function SloganLens({ text }: { text: string }) {
  const rootRef = React.useRef<HTMLParagraphElement>(null)
  const baseRef = React.useRef<HTMLSpanElement>(null)
  const inkRef = React.useRef<HTMLSpanElement>(null)

  // Fit the slogan to the footer width.
  React.useEffect(() => {
    const root = rootRef.current
    const base = baseRef.current
    if (!root || !base) return
    const fit = () => {
      root.style.fontSize = "100px"
      const width = base.getBoundingClientRect().width
      const room = root.clientWidth * 0.9
      if (width) root.style.fontSize = `${Math.min(400, (100 * room) / width)}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(root)
    return () => ro.disconnect()
  }, [text])

  React.useEffect(() => {
    const root = rootRef.current
    const base = baseRef.current
    const ink = inkRef.current
    if (!root || !base || !ink) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const baseChars = Array.from(base.querySelectorAll<HTMLElement>("[data-c]"))
    const inkChars = Array.from(ink.querySelectorAll<HTMLElement>("[data-c]"))
    let centers: [number, number][] = []
    let x = 0, y = 0, tx = 0, ty = 0, r = 0, tr = 0, speed = 0, frame = 0
    let sweep: { start: number; from: number; to: number } | null = null

    const size = () => parseFloat(getComputedStyle(root).fontSize) || 100
    const measure = () => {
      const box = ink.getBoundingClientRect()
      centers = baseChars.map((el) => {
        el.style.translate = ""
        const c = el.getBoundingClientRect()
        return [c.left + c.width / 2 - box.left, c.top + c.height / 2 - box.top]
      })
    }

    const tick = (now: number) => {
      frame = 0
      const fs = size()
      const max = fs * 0.92
      if (sweep) {
        const t = Math.min(1, (now - sweep.start) / 2600)
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
        tx = sweep.from + (sweep.to - sweep.from) * eased
        tr = t < 1 ? max * 0.8 : 0
        if (t >= 1) sweep = null
      }
      const prev = x
      x += (tx - x) * 0.15
      y += (ty - y) * 0.15
      r += (tr - r) * 0.13
      speed = speed * 0.82 + (x - prev) * 0.18

      const radius = Math.max(0, r)
      const stretch = Math.min(0.6, Math.abs(speed) / (fs * 0.1))
      const strength = radius / max
      ink.style.clipPath =
        radius < 0.5
          ? "ellipse(0 0)"
          : `ellipse(${radius * (1 + stretch)}px ${radius * (1 - stretch * 0.35)}px at ${x}px ${y}px)`

      const reach = fs * 1.05
      centers.forEach(([cx, cy], i) => {
        const dx = (cx - x) / reach
        const dy = (cy - y) / (reach * 1.6)
        const pull = Math.exp(-(dx * dx + dy * dy) / 2)
        const translate = `${fs * 0.075 * strength * dx * pull}px 0`
        const rotate = `${-dx * pull * 2.5 * strength}deg`
        for (const el of [baseChars[i], inkChars[i]]) {
          el.style.translate = translate
          el.style.rotate = rotate
        }
      })

      if (sweep || Math.abs(tx - x) > 0.3 || Math.abs(tr - r) > 0.3 || Math.abs(speed) > 0.05) run()
    }
    const run = () => {
      frame ||= requestAnimationFrame(tick)
    }

    const follow = (e: PointerEvent) => {
      if (!centers.length) measure()
      const box = ink.getBoundingClientRect()
      tx = e.clientX - box.left
      ty = e.clientY - box.top
      if (r < 2) {
        x = tx
        y = ty
      }
      tr = size() * 0.92
      sweep = null
      run()
    }
    const enter = (e: PointerEvent) => {
      measure()
      follow(e)
    }
    const leave = () => {
      tr = 0
      run()
    }
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") leave()
    }

    root.addEventListener("pointerenter", enter)
    root.addEventListener("pointermove", follow)
    root.addEventListener("pointerleave", leave)
    root.addEventListener("pointercancel", leave)
    root.addEventListener("pointerup", up)

    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return
        io.disconnect()
        timer = window.setTimeout(() => {
          if (frame || r > 1) return
          measure()
          const box = ink.getBoundingClientRect()
          const fs = size()
          x = -fs
          r = 0
          y = ty = box.height / 2
          sweep = { start: performance.now(), from: -fs * 0.4, to: box.width + fs * 0.4 }
          run()
        }, 350)
      },
      { threshold: 0.6 }
    )
    io.observe(root)

    return () => {
      io.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      root.removeEventListener("pointerenter", enter)
      root.removeEventListener("pointermove", follow)
      root.removeEventListener("pointerleave", leave)
      root.removeEventListener("pointercancel", leave)
      root.removeEventListener("pointerup", up)
    }
  }, [text])

  const words = text.split(" ")
  // Break into two lines on phones, roughly halfway.
  const breakAt = Math.ceil(words.length / 2)
  const letters = words.map((word, i) => (
    <React.Fragment key={i}>
      {i === breakAt && <br className="sm:hidden" />}
      <span className="inline-block">
        {Array.from(word).map((char, j) => (
          <span key={j} data-c className="inline-block">
            {char}
          </span>
        ))}
      </span>{" "}
    </React.Fragment>
  ))

  return (
    <p
      ref={rootRef}
      className="grid touch-pan-y justify-items-center overflow-hidden py-[0.15em] text-center font-display leading-[0.95] whitespace-nowrap uppercase select-none pointer-fine:motion-safe:cursor-none"
      style={{ fontSize: "8vw" }}
    >
      <span className="sr-only">{text}</span>
      <span ref={baseRef} aria-hidden className="col-start-1 row-start-1 text-primary-foreground/15">
        {letters}
      </span>
      <span
        ref={inkRef}
        aria-hidden
        className="pointer-events-none col-start-1 row-start-1 text-primary-foreground motion-reduce:hidden"
        style={{ clipPath: "ellipse(0 0)" }}
      >
        {letters}
      </span>
    </p>
  )
}
