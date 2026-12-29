"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface AgentNode {
  initials: string
  name: string
  role: string
  specialty: string
}

interface AvatarFanProps {
  members: AgentNode[]
  activeIndex?: number
  onSelect?: (index: number) => void
  className?: string
}

/**
 * Overlapping broker/team monogram medallions that smoothly fan out on hover
 * or focus to reveal routing specialties without fabricated portrait photos.
 */
export function AvatarFan({
  members,
  activeIndex,
  onSelect,
  className,
}: AvatarFanProps) {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      className={cn("inline-flex flex-col gap-2", className)}
    >
      <div className="relative flex h-11 items-center">
        {members.map((member, idx) => {
          const mid = (members.length - 1) / 2
          const offsetFromCenter = idx - mid
          const baseX = idx * 24
          const fanX = idx * 34
          const fanY = Math.abs(offsetFromCenter) * -2
          const fanRotate = offsetFromCenter * 5
          const isSelected = activeIndex === idx

          return (
            <button
              key={member.name}
              type="button"
              onClick={() => {
                setExpanded(true)
                onSelect?.(idx)
              }}
              aria-label={`${member.name}, ${member.role}`}
              title={`${member.name} (${member.role})`}
              style={{
                transform: expanded
                  ? `translate3d(${fanX}px, ${fanY}px, 0) rotate(${fanRotate}deg) scale(${isSelected ? 1.08 : 1})`
                  : `translate3d(${baseX}px, 0, 0) rotate(0deg) scale(${isSelected ? 1.05 : 1})`,
                zIndex: isSelected ? 20 : members.length - idx,
              }}
              className={cn(
                "absolute left-0 flex size-10 cursor-pointer items-center justify-center rounded-full border text-xs font-semibold tracking-wider transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border/90 bg-card text-foreground shadow-sm surface-specular hover:border-primary/60"
              )}
            >
              {member.initials}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
        <span className="font-mono uppercase tracking-wider text-primary">
          {expanded ? "Routing Pool Ready" : "Hover to fan broker pool"}
        </span>
        {activeIndex !== undefined && members[activeIndex] && (
            <span>
              Assigned: <strong className="text-foreground font-medium">{members[activeIndex].name}</strong> ({members[activeIndex].role})
            </span>
        )}
      </div>
    </div>
  )
}
