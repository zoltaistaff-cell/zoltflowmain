"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TooltipProps {
  content: string
  children: React.ReactNode
  className?: string
}

/**
 * Lightweight contextual tooltip triggered on hover and keyboard focus.
 */
export function Tooltip({ content, children, className }: TooltipProps) {
  const id = React.useId()

  return (
    <span className={cn("group/tt relative inline-flex items-center", className)}>
      <span aria-describedby={id} className="inline-flex items-center">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-xs -translate-x-1/2 translate-y-1 rounded-lg border border-border/85 bg-popover px-3 py-1.5 text-[11px] font-medium leading-snug text-popover-foreground opacity-0 shadow-lg surface-specular transition-all duration-200 group-hover/tt:translate-y-0 group-hover/tt:opacity-100 group-focus-within/tt:translate-y-0 group-focus-within/tt:opacity-100"
      >
        {content}
      </span>
    </span>
  )
}
