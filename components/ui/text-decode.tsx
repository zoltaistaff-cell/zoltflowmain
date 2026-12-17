"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TextDecodeProps {
  text: string
  className?: string
  durationMs?: number
  delayMs?: number
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#"

/**
 * Selective character-decoding text reveal triggered once on viewport entry.
 * Preserves exact final string for screen readers and respects reduced motion.
 */
export function TextDecode({
  text,
  className,
  durationMs = 620,
  delayMs = 0,
}: TextDecodeProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [rendered, setRendered] = React.useState(text)
  const triggered = React.useRef(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setRendered(text)
      return
    }

    let rafId = 0
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    const startDecode = () => {
      const start = performance.now()
      const length = text.length

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs)
        const resolvedCount = Math.floor(progress * length)

        let out = ""
        for (let i = 0; i < length; i++) {
          const ch = text[i]
          if (ch === " " || ch === "•" || ch === "&" || i < resolvedCount) {
            out += ch
          } else {
            const idx = (i * 7 + Math.floor(now / 36)) % GLYPHS.length
            out += GLYPHS[idx]
          }
        }

        setRendered(out)

        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        } else {
          setRendered(text)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true
          observer.disconnect()
          if (delayMs > 0) {
            timeoutId = setTimeout(startDecode, delayMs)
          } else {
            startDecode()
          }
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timeoutId) clearTimeout(timeoutId)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [delayMs, durationMs, text])

  return (
    <span ref={ref} aria-label={text} className={cn(className)}>
      <span aria-hidden="true">{rendered}</span>
    </span>
  )
}
