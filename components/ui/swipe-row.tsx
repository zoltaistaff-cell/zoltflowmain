"use client"

import * as React from "react"
import { Check, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SwipeRowProps {
  children: React.ReactNode
  onApprove?: () => void
  onDismiss?: () => void
  approveLabel?: string
  dismissLabel?: string
  collapsing?: boolean
  className?: string
}

/**
 * Touch & pointer-swipeable row with left/right action trays and smooth
 * Delete Collapse transition when dismissed.
 */
export function SwipeRow({
  children,
  onApprove,
  onDismiss,
  approveLabel = "Route",
  dismissLabel = "Archive",
  collapsing = false,
  className,
}: SwipeRowProps) {
  const [offsetX, setOffsetX] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const startX = React.useRef(0)

  const threshold = 76

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return
    startX.current = e.clientX
    setDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const dx = e.clientX - startX.current
    const clamped = Math.max(-110, Math.min(110, dx))
    setOffsetX(clamped)
  }

  const handlePointerEnd = () => {
    if (!dragging) return
    setDragging(false)

    if (offsetX >= threshold && onApprove) {
      onApprove()
    } else if (offsetX <= -threshold && onDismiss) {
      onDismiss()
    }
    setOffsetX(0)
  }

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        collapsing ? "grid-rows-[0fr] opacity-0 -my-1" : "grid-rows-[1fr] opacity-100",
        className
      )}
    >
      <div className="overflow-hidden">
        <div className="relative overflow-hidden rounded-xl border border-border/75 bg-card/50">
          {/* Left Action Tray (Swipe Right -> Approve/Route) */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-y-0 left-0 flex items-center gap-1.5 bg-primary/15 px-4 text-xs font-medium text-primary transition-opacity",
              offsetX > 12 ? "opacity-100" : "opacity-0"
            )}
          >
            <Check className="size-3.5" />
            <span>{approveLabel}</span>
          </div>

          {/* Right Action Tray (Swipe Left -> Dismiss/Archive) */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-y-0 right-0 flex items-center gap-1.5 bg-destructive/15 px-4 text-xs font-medium text-destructive transition-opacity",
              offsetX < -12 ? "opacity-100" : "opacity-0"
            )}
          >
            <span>{dismissLabel}</span>
            <Trash2 className="size-3.5" />
          </div>

          {/* Foreground Swipe Surface */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{
              transform: `translate3d(${offsetX}px, 0, 0)`,
              transition: dragging ? "none" : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative z-10 touch-pan-y select-none bg-card/95 p-4 surface-specular"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
