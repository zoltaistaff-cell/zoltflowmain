"use client"

import { useEffect, useRef } from "react"

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: -9999, y: -9999 })
  const frame = useRef<number>(0)
  const active = useRef(false)

  useEffect(() => {
    // Disable on mobile/tablet touch screens and reduced motion
    const isTouch = window.matchMedia("(pointer: coarse)").matches
    if (isTouch) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const handleMove = (e: PointerEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (!active.current) {
        active.current = true
        if (glowRef.current) glowRef.current.style.opacity = "0.035" // ultra-subtle ambient warmth
      }
    }

    const handleLeave = () => {
      active.current = false
      if (glowRef.current) glowRef.current.style.opacity = "0"
    }

    const tick = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${pos.current.x - 150}px, ${pos.current.y - 150}px, 0)`
      }
      frame.current = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", handleMove)
    document.addEventListener("pointerleave", handleLeave)
    frame.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("pointermove", handleMove)
      document.removeEventListener("pointerleave", handleLeave)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[300px] w-[300px] rounded-full bg-primary opacity-0 blur-[140px] transition-opacity duration-700"
    />
  )
}
