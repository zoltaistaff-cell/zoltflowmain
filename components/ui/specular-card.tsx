"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface SpecularCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Emphasizes the card with a subtle champagne bronze accent baseline. */
  featured?: boolean
}

/**
 * Architectural card surface with a razor-thin 1px champagne-bronze perimeter
 * highlight that subtly tracks the pointer on desktop without heavy glow blur.
 */
export function SpecularCard({
  children,
  className,
  featured = false,
  ...props
}: SpecularCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const canTrack = React.useRef(false)

  React.useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    canTrack.current = !isCoarse && !prefersReduced
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTrack.current || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        "group/spec relative overflow-hidden rounded-xl border bg-card/85 text-card-foreground surface-specular transition-[border-color,background-color,box-shadow] duration-300",
        featured
          ? "border-primary/45 bg-card shadow-[0_12px_40px_-16px_oklch(0_0_0/0.6)]"
          : "border-border/80 hover:border-primary/35 hover:bg-card",
        className
      )}
      {...props}
    >
      {/* Crisp 1px pointer-tracked metallic perimeter highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spec:opacity-100"
        style={{
          padding: "1px",
          background:
            "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), var(--specular-edge), transparent 72%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Restrained inner ambient reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spec:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--specular-glow), transparent 75%)",
        }}
      />

      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px champagne-hairline"
        />
      )}

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  )
}
