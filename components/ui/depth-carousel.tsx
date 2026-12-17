"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DepthCarouselItem {
  id: string
  badge: string
  title: string
  subtitle: string
  details: string[]
  syncLatency: string
}

interface DepthCarouselProps {
  items: DepthCarouselItem[]
  className?: string
}

/**
 * 3D perspective carousel with spatial depth, rotateY falloff, touch swipe,
 * and keyboard navigation.
 */
export function DepthCarousel({ items, className }: DepthCarouselProps) {
  const [active, setActive] = React.useState(0)
  const touchStartX = React.useRef<number | null>(null)

  const count = items.length
  const go = (delta: number) => {
    setActive((prev) => (prev + delta + count) % count)
  }

  const getOffset = (index: number) => {
    let diff = index - active
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  return (
    <div className={cn("relative", className)}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Supported CRM and channel integrations"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1)
          if (e.key === "ArrowRight") go(1)
        }}
        onPointerDown={(e) => {
          touchStartX.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (touchStartX.current === null) return
          const dx = e.clientX - touchStartX.current
          if (dx > 45) go(-1)
          else if (dx < -45) go(1)
          touchStartX.current = null
        }}
        className="relative mx-auto h-[305px] w-full max-w-4xl overflow-hidden outline-none sm:h-[260px]"
        style={{ perspective: "1100px" }}
      >
        <div className="relative flex h-full w-full items-center justify-center">
          {items.map((item, idx) => {
            const offset = getOffset(idx)
            const abs = Math.abs(offset)
            const isVisible = abs <= 2

            if (!isVisible) return null

            const translateX = offset * 56
            const translateZ = -abs * 110
            const rotateY = offset * -14
            const scale = Math.max(0.76, 1 - abs * 0.11)
            const opacity = abs === 0 ? 1 : abs === 1 ? 0.62 : 0.25

            return (
              <div
                key={item.id}
                onClick={() => setActive(idx)}
                style={{
                  transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 30 - abs * 10,
                }}
                className={cn(
                  "absolute w-[86%] max-w-md cursor-pointer rounded-2xl border p-5 sm:p-7 surface-specular transition-[transform,opacity,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  abs === 0
                    ? "border-primary/45 bg-card shadow-[0_24px_54px_-22px_oklch(0_0_0/0.8)]"
                    : "border-border/70 bg-card/80 hover:border-primary/30"
                )}
              >
                {abs === 0 && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
                    {item.badge}
                  </span>
                  <span className="rounded-full border border-border/70 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.syncLatency}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {item.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                  {item.details.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-border/60 bg-background/60 px-2 py-1 text-[11px] text-foreground/85"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous integration"
          className="flex size-8 items-center justify-center rounded-full border border-border/80 bg-card/80 text-muted-foreground surface-specular transition-colors hover:border-primary/45 hover:text-foreground cursor-pointer"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Select ${item.title}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                active === idx ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next integration"
          className="flex size-8 items-center justify-center rounded-full border border-border/80 bg-card/80 text-muted-foreground surface-specular transition-colors hover:border-primary/45 hover:text-foreground cursor-pointer"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
