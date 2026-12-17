"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface OdometerProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  /** Optional key change retriggers the digit roll (e.g. toggling timeframe). */
  triggerKey?: string | number
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

/**
 * Vertical digit-drum odometer counter triggered on viewport entry.
 * Uses CSS transforms for smooth 60fps rolling and respects reduced motion.
 */
export function Odometer({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  triggerKey,
}: OdometerProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [active, setActive] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setReduced(true)
      setActive(true)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (triggerKey === undefined || reduced) return
    setActive(false)
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setActive(true))
    })
    return () => cancelAnimationFrame(id)
  }, [triggerKey, reduced])

  const formatted = value.toFixed(decimals)
  const chars = formatted.split("")

  return (
    <span
      ref={ref}
      aria-label={`${prefix}${formatted}${suffix}`}
      className={cn("inline-flex items-baseline tabular-nums", className)}
    >
      {prefix && <span aria-hidden="true">{prefix}</span>}
      {chars.map((char, idx) => {
        const digit = Number(char)
        if (Number.isNaN(digit)) {
          return (
            <span key={`sep-${idx}`} aria-hidden="true">
              {char}
            </span>
          )
        }

        const offsetPercent = active ? digit * 10 : 0
        const delayMs = idx * 70

        return (
          <span
            key={`d-${idx}-${chars.length}`}
            aria-hidden="true"
            className="relative inline-block h-[1.12em] overflow-hidden align-bottom"
          >
            <span
              style={{
                transform: `translate3d(0, -${offsetPercent}%, 0)`,
                transitionDuration: reduced ? "0ms" : `${720 + idx * 110}ms`,
                transitionDelay: reduced ? "0ms" : `${delayMs}ms`,
              }}
              className="flex flex-col leading-[1.12em] transition-transform ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1.12em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        )
      })}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  )
}
