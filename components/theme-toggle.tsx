"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { cn } from "@/lib/utils"

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>
    finished: Promise<void>
  }
}

/**
 * Tactile pill theme toggle featuring spring squash-and-stretch thumb physics
 * paired with a radial Dark Mode Wipe via the View Transitions API.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [animDir, setAnimDir] = useState<"right" | "left" | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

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
    const nextTheme = isDark ? "light" : "dark"
    const nextDir = nextTheme === "dark" ? "right" : "left"

    const doc = document as ViewTransitionDocument
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!doc.startViewTransition || prefersReduced || !buttonRef.current) {
      setAnimDir(nextDir)
      setTheme(nextTheme)
      return
    }

    const rect = buttonRef.current.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setAnimDir(nextDir)
        setTheme(nextTheme)
      })
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
      .catch(() => {
        // Safe fallback if transition is interrupted
      })
  }

  return (
    <button
      ref={buttonRef}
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
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-1.5"
      >
        <Sun
          className={cn(
            "size-3 transition-all duration-300",
            !isDark ? "scale-75 opacity-0" : "scale-100 text-muted-foreground/50 opacity-70"
          )}
        />
        <Moon
          className={cn(
            "size-3 transition-all duration-300",
            isDark ? "scale-75 opacity-0" : "scale-100 text-muted-foreground/50 opacity-70"
          )}
        />
      </span>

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
