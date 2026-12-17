"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface AnimatedCheckProps {
  className?: string
  delayMs?: number
  /** Force re-trigger or immediate draw (useful in dynamic confirmation states). */
  active?: boolean
}

/**
 * Self-drawing SVG checkmark triggered on viewport entry or active prop.
 */
export function AnimatedCheck({
  className,
  delayMs = 0,
  active,
}: AnimatedCheckProps) {
  const ref = React.useRef<SVGSVGElement>(null)
  const [drawn, setDrawn] = React.useState(Boolean(active))

  React.useEffect(() => {
    if (active !== undefined) {
      setDrawn(active)
      return
    }

    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setDrawn(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [active])

  return (
    <svg
      ref={ref}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("size-3.5 shrink-0", className)}
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={drawn && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
        className={cn(drawn ? "animate-check-draw" : "opacity-0")}
      />
    </svg>
  )
}
