"use client"

import * as React from "react"
import { GripVertical, ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DragRuleItem {
  id: string
  priority: string
  title: string
  channel: string
  sla: string
}

interface DragLiftListProps {
  items: DragRuleItem[]
  onReorder: (nextItems: DragRuleItem[]) => void
  className?: string
}

/**
 * Interactive drag-and-drop priority queue with subtle physical lift, shadow,
 * and keyboard reorder fallback.
 */
export function DragLiftList({ items, onReorder, className }: DragLiftListProps) {
  const [draggingId, setDraggingId] = React.useState<string | null>(null)
  const [dragOffsetY, setDragOffsetY] = React.useState(0)
  const dragStartY = React.useRef(0)
  const activeIdx = React.useRef(-1)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: string, index: number) => {
    if ((e.target as HTMLElement).closest("button")) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStartY.current = e.clientY
    activeIdx.current = index
    setDraggingId(id)
    setDragOffsetY(0)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId) return
    const dy = e.clientY - dragStartY.current
    setDragOffsetY(dy)

    const rowHeight = 68
    const idx = activeIdx.current
    if (dy > rowHeight * 0.6 && idx < items.length - 1) {
      const next = [...items]
      const [moved] = next.splice(idx, 1)
      next.splice(idx + 1, 0, moved)
      onReorder(next)
      activeIdx.current = idx + 1
      dragStartY.current = e.clientY
      setDragOffsetY(0)
    } else if (dy < -rowHeight * 0.6 && idx > 0) {
      const next = [...items]
      const [moved] = next.splice(idx, 1)
      next.splice(idx - 1, 0, moved)
      onReorder(next)
      activeIdx.current = idx - 1
      dragStartY.current = e.clientY
      setDragOffsetY(0)
    }
  }

  const handlePointerUp = () => {
    setDraggingId(null)
    setDragOffsetY(0)
    activeIdx.current = -1
  }

  const moveBy = (index: number, delta: -1 | 1) => {
    const target = index + delta
    if (target < 0 || target >= items.length) return
    const next = [...items]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    onReorder(next)
  }

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item, idx) => {
        const isDragging = draggingId === item.id
        return (
          <div
            key={item.id}
            onPointerDown={(e) => handlePointerDown(e, item.id, idx)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={
              isDragging
                ? {
                    transform: `translate3d(0, ${dragOffsetY}px, 0) scale(1.025) rotate(-0.4deg)`,
                    zIndex: 30,
                  }
                : undefined
            }
            className={cn(
              "relative flex touch-none select-none items-center justify-between gap-3 rounded-xl border px-4 py-3 surface-specular transition-[box-shadow,border-color,background-color] duration-200",
              isDragging
                ? "cursor-grabbing border-primary/60 bg-card shadow-[0_20px_44px_-12px_oklch(0_0_0/0.75)]"
                : "cursor-grab border-border/75 bg-background/60 hover:border-primary/35 hover:bg-card/80"
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <GripVertical className="size-4 shrink-0 text-muted-foreground/60" />
              <span className="font-mono text-[11px] font-semibold text-primary tabular-nums">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs sm:text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {item.channel} • SLA: {item.sla}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <span className="hidden sm:inline-flex rounded-md border border-border/60 bg-card/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {item.priority}
              </span>
              <button
                type="button"
                onClick={() => moveBy(idx, -1)}
                disabled={idx === 0}
                aria-label={`Move ${item.title} up`}
                className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="size-3" />
              </button>
              <button
                type="button"
                onClick={() => moveBy(idx, 1)}
                disabled={idx === items.length - 1}
                aria-label={`Move ${item.title} down`}
                className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="size-3" />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
