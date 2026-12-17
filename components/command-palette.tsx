"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { useRouter } from "next/navigation"
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  Sparkles,
  FileText,
  Calendar,
  Layers,
  Workflow,
  HelpCircle,
  Command,
} from "lucide-react"
import { useToast } from "@/components/ui/toast-stack"
import { cn } from "@/lib/utils"

interface CommandAction {
  id: string
  label: string
  group: "Navigate" | "Actions" | "Pages"
  keywords: string
  icon: React.ComponentType<{ className?: string }>
  run: () => void
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const { resolvedTheme, setTheme } = useTheme()
  const { pushToast } = useToast()
  const router = useRouter()

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }

    const onOpenCustom = () => setOpen(true)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("zoltflow:open-command-palette", onOpenCustom)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("zoltflow:open-command-palette", onOpenCustom)
    }
  }, [])

  React.useEffect(() => {
    if (open) {
      setQuery("")
      setSelectedIdx(0)
      requestAnimationFrame(() => inputRef.current?.focus())
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const scrollTo = React.useCallback(
    (hash: string) => {
      setOpen(false)
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      } else {
        router.push(`/${hash}`)
      }
    },
    [router]
  )

  const actions: CommandAction[] = React.useMemo(
    () => [
      {
        id: "services",
        label: "Explore Architecture & Solutions",
        group: "Navigate",
        keywords: "services offers bento lead capture",
        icon: Layers,
        run: () => scrollTo("#services"),
      },
      {
        id: "studio",
        label: "Open Live AI Automation Studio",
        group: "Navigate",
        keywords: "demo visualization simulation dashboard qualification",
        icon: Sparkles,
        run: () => scrollTo("#automation-studio"),
      },
      {
        id: "process",
        label: "View Execution Flow",
        group: "Navigate",
        keywords: "how it works process workflow steps",
        icon: Workflow,
        run: () => scrollTo("#process"),
      },
      {
        id: "pricing",
        label: "Review Investment Structure",
        group: "Navigate",
        keywords: "pricing plans tiers deployment",
        icon: FileText,
        run: () => scrollTo("#pricing"),
      },
      {
        id: "faq",
        label: "Read Frequently Asked Questions",
        group: "Navigate",
        keywords: "faq questions answers crm",
        icon: HelpCircle,
        run: () => scrollTo("#faq"),
      },
      {
        id: "contact",
        label: "Book 15-Minute Discovery Call",
        group: "Actions",
        keywords: "contact book call schedule briefing",
        icon: Calendar,
        run: () => scrollTo("#contact"),
      },
      {
        id: "theme",
        label: resolvedTheme === "dark" ? "Switch to Alabaster Light Theme" : "Switch to Obsidian Dark Theme",
        group: "Actions",
        keywords: "theme dark light appearance mode",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        run: () => {
          const next = resolvedTheme === "dark" ? "light" : "dark"
          setTheme(next)
          setOpen(false)
          pushToast({
            title: `Theme switched to ${next === "dark" ? "Obsidian Dark" : "Alabaster Light"}`,
            tone: "info",
          })
        },
      },
      {
        id: "copy-email",
        label: "Copy Direct Email (zolt.ai.staff@gmail.com)",
        group: "Actions",
        keywords: "email copy contact support",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText("zolt.ai.staff@gmail.com")
          setOpen(false)
          pushToast({
            title: "Email copied to clipboard",
            description: "zolt.ai.staff@gmail.com",
            tone: "success",
          })
        },
      },
      {
        id: "apply",
        label: "Private Deployment Intake (/apply)",
        group: "Pages",
        keywords: "apply intake application",
        icon: ArrowRight,
        run: () => {
          setOpen(false)
          router.push("/apply")
        },
      },
    ],
    [pushToast, resolvedTheme, router, scrollTo, setTheme]
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
    )
  }, [actions, query])

  React.useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  if (!open) return null

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIdx((prev) => (prev + 1) % Math.max(1, filtered.length))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIdx((prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length))
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault()
      filtered[selectedIdx].run()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[90] flex items-start justify-center bg-background/75 px-4 pt-[14vh] backdrop-blur-md animate-in fade-in duration-150"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border/85 bg-card shadow-[0_28px_70px_-18px_oklch(0_0_0/0.85)] surface-specular animate-in zoom-in-95 fade-in duration-150"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />

        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border/70 px-4 py-3.5">
          <Search className="size-4 shrink-0 text-primary" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, run action, or switch theme..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center rounded border border-border/80 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const isSelected = idx === selectedIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer",
                    isSelected
                      ? "bg-primary/12 text-foreground"
                      : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className={cn("size-4 shrink-0", isSelected ? "text-primary" : "text-muted-foreground")} />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
                    {item.group}
                  </span>
                </button>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border/60 bg-background/50 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Command className="size-3 text-primary" /> ZoltFlow Navigation
          </span>
          <span className="font-mono text-[10px]">↑↓ Select • ↵ Execute</span>
        </div>
      </div>
    </div>
  )
}
