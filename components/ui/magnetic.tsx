"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface MagneticProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum magnetic pull distance in pixels for the outer element. */
  strength?: number
  /** Extra subtle parallax factor for children inside `[data-magnetic-inner]`. */
  innerStrength?: number
  disabled?: boolean
}

/**
 * Applies smooth, damped-spring magnetic attraction toward the pointer on desktop.
 * Automatically idles its animation frame loop when settled and respects reduced motion.
 */
export function Magnetic({
  children,
  className,
  strength = 7,
  innerStrength = 4,
  disabled = false,
  ...props
}: MagneticProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const target = React.useRef({ x: 0, y: 0 })
  const current = React.useRef({ x: 0, y: 0 })
  const rafId = React.useRef<number | null>(null)
  const enabledRef = React.useRef(false)

  React.useEffect(() => {
    if (disabled) {
      enabledRef.current = false
      return
    }
    const isCoarse = window.matchMedia("(pointer: coarse)").matches
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    enabledRef.current = !isCoarse && !prefersReduced

    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current)
        rafId.current = null
      }
    }
  }, [disabled])

  const animate = React.useCallback(() => {
    const el = ref.current
    if (!el) {
      rafId.current = null
      return
    }

    const ease = 0.16
    const dx = target.current.x - current.current.x
    const dy = target.current.y - current.current.y

    current.current.x += dx * ease
    current.current.y += dy * ease

    const settled =
      Math.abs(dx) < 0.04 &&
      Math.abs(dy) < 0.04 &&
      Math.abs(current.current.x) < 0.04 &&
      Math.abs(current.current.y) < 0.04 &&
      target.current.x === 0 &&
      target.current.y === 0

    if (settled) {
      current.current = { x: 0, y: 0 }
      el.style.transform = ""
      el.style.setProperty("--mag-ix", "0px")
      el.style.setProperty("--mag-iy", "0px")
      rafId.current = null
      return
    }

    const tx = current.current.x.toFixed(2)
    const ty = current.current.y.toFixed(2)
    el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`

    const ratio = strength > 0 ? innerStrength / strength : 0
    el.style.setProperty("--mag-ix", `${(current.current.x * ratio).toFixed(2)}px`)
    el.style.setProperty("--mag-iy", `${(current.current.y * ratio).toFixed(2)}px`)

    rafId.current = requestAnimationFrame(animate)
  }, [innerStrength, strength])

  const startLoop = React.useCallback(() => {
    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(animate)
    }
  }, [animate])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabledRef.current || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const relY = ((e.clientY - rect.top) / rect.height) * 2 - 1

    target.current = {
      x: Math.max(-1, Math.min(1, relX)) * strength,
      y: Math.max(-1, Math.min(1, relY)) * strength,
    }
    startLoop()
  }

  const handlePointerLeave = () => {
    if (!enabledRef.current) return
    target.current = { x: 0, y: 0 }
    startLoop()
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("inline-block will-change-transform", className)}
      {...props}
    >
      {children}
    </div>
  )
}
