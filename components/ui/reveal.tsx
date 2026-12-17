"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number
}

/**
 * Lightweight IntersectionObserver scroll reveal with subtle architectural motion.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : "0ms",
        ...style,
      }}
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface AnimatedMetricProps {
  prefix?: string
  value: number
  decimals?: number
  suffix?: string
  durationMs?: number
}

/**
 * Smooth eased count-up display with tabular numerals when scrolled into view.
 */
export function AnimatedMetric({
  prefix = "",
  value,
  decimals = 0,
  suffix = "",
  durationMs = 950,
}: AnimatedMetricProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = React.useState<string>(() => value.toFixed(decimals))
  const hasAnimated = React.useRef(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setDisplay(value.toFixed(decimals))
      return
    }

    let rafId = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          observer.disconnect()

          const start = performance.now()
          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(1, elapsed / durationMs)
            // Ease-out quartic for crisp luxury deceleration
            const eased = 1 - Math.pow(1 - progress, 4)
            const current = value * eased
            setDisplay(current.toFixed(decimals))

            if (progress < 1) {
              rafId = requestAnimationFrame(tick)
            } else {
              setDisplay(value.toFixed(decimals))
            }
          }
          rafId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [decimals, durationMs, value])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
