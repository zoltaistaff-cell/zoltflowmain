"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Tactile pill theme toggle featuring spring-physics squash-and-stretch
 * deformation during transitions between Dark (Obsidian) and Light (Alabaster).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [animDir, setAnimDir] = useState<"right" | "left" | null>(null)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div
        className={cn(
          "h-8 w-14 rounded-full border border-border/60 bg-card/50",
          className
        )}
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === "dark"

  const handleToggle = () => {
    const nextDark = !isDark
    setAnimDir(nextDark ? "right" : "left")
    setTheme(nextDark ? "dark" : "light")
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={handleToggle}
      className={cn(
        "group relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-border/80 bg-card/80 p-1 surface-specular transition-colors duration-300 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]",
        className
      )}
    >
      {/* Subtle track background icons */}
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-1.5"
      >
        <Sun
          className={cn(
            "size-3 transition-all duration-300",
            !isDark ? "opacity-0 scale-75" : "text-muted-foreground/50 opacity-70 scale-100"
          )}
        />
        <Moon
          className={cn(
            "size-3 transition-all duration-300",
            isDark ? "opacity-0 scale-75" : "text-muted-foreground/50 opacity-70 scale-100"
          )}
        />
      </span>

      {/* Squash & stretch sliding thumb */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-1 top-1 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors duration-300",
          animDir === "right" && "animate-squash-right",
          animDir === "left" && "animate-squash-left",
          !animDir && (isDark ? "translate-x-6" : "translate-x-0")
        )}
      >
        {isDark ? (
          <Moon className="size-3.5 transition-transform duration-500 rotate-0 group-hover:-rotate-12" />
        ) : (
          <Sun className="size-3.5 transition-transform duration-500 rotate-0 group-hover:rotate-45" />
        )}
      </span>
    </button>
  )
}
