"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TooltipProps {
  content: string
  children: React.ReactNode
  align?: "center" | "end" | "start"
  className?: string
}

/**
 * Lightweight contextual tooltip triggered on hover and keyboard focus.
 */
export function Tooltip({
  content,
  children,
  align = "center",
  className,
}: TooltipProps) {
  const id = React.useId()

  const posClass =
    align === "end"
      ? "right-0"
      : align === "start"
        ? "left-0"
        : "left-1/2 -translate-x-1/2"

  return (
    <span className={cn("group/tt relative inline-flex items-center", className)}>
      <span aria-describedby={id} className="inline-flex items-center">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-50 mb-2 w-60 max-w-[calc(100vw-2rem)] translate-y-1 rounded-lg border border-border/85 bg-popover px-3 py-2 text-[11px] font-medium leading-snug text-popover-foreground opacity-0 shadow-lg surface-specular transition-all duration-200 group-hover/tt:translate-y-0 group-hover/tt:opacity-100 group-focus-within/tt:translate-y-0 group-focus-within/tt:opacity-100",
          posClass
        )}
      >
        {content}
      </span>
    </span>
  )
}
