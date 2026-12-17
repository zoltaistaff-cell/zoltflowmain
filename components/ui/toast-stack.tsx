"use client"

import * as React from "react"
import { CheckCircle2, Info, AlertCircle, X, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export type ToastTone = "success" | "info" | "warning"

export interface ToastOptions {
  title: string
  description?: string
  tone?: ToastTone
  durationMs?: number
  actionLabel?: string
  onAction?: () => void
}

interface ToastItem extends ToastOptions {
  id: string
  durationMs: number
  tone: ToastTone
}

interface ToastContextValue {
  pushToast: (options: ToastOptions) => string
  dismissToast: (id: string) => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    throw new Error("useToast must be used inside ToastProvider")
  }
  return ctx
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])
  const timersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  const dismissToast = React.useCallback((id: string) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id])
      delete timersRef.current[id]
    }
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = React.useCallback(
    (options: ToastOptions) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const durationMs = options.durationMs ?? 4800
      const item: ToastItem = {
        ...options,
        id,
        durationMs,
        tone: options.tone ?? "info",
      }

      setToasts((prev) => [item, ...prev].slice(0, 3))

      timersRef.current[id] = setTimeout(() => {
        dismissToast(id)
      }, durationMs)

      return id
    },
    [dismissToast]
  )

  React.useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout)
    }
  }, [])

  return (
    <ToastContext.Provider value={{ pushToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-label="Notifications"
        className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[calc(100vw-2rem)] max-w-sm flex-col-reverse gap-2 sm:bottom-6 sm:right-6"
      >
        {toasts.map((toast, idx) => (
          <ToastCard
            key={toast.id}
            toast={toast}
            depth={idx}
            onDismiss={() => dismissToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastCard({
  toast,
  depth,
  onDismiss,
}: {
  toast: ToastItem
  depth: number
  onDismiss: () => void
}) {
  const Icon =
    toast.tone === "success"
      ? CheckCircle2
      : toast.tone === "warning"
        ? AlertCircle
        : Info

  const scale = Math.max(0.92, 1 - depth * 0.035)
  const opacity = Math.max(0.75, 1 - depth * 0.12)

  return (
    <div
      role="status"
      style={{
        transform: `scale(${scale})`,
        opacity,
      }}
      className={cn(
        "pointer-events-auto relative overflow-hidden rounded-xl border border-border/85 bg-card/95 p-4 shadow-[0_18px_42px_-16px_oklch(0_0_0/0.7)] surface-specular backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] animate-in fade-in slide-in-from-bottom-3"
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px champagne-hairline" />

      <div className="flex items-start gap-3">
        <div
          className={cn(
            "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border",
            toast.tone === "warning"
              ? "border-destructive/30 bg-destructive/10 text-destructive"
              : "border-primary/25 bg-primary/10 text-primary"
          )}
        >
          <Icon className="size-4" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-heading text-sm font-medium text-foreground">
            {toast.title}
          </p>
          {toast.description && (
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {toast.description}
            </p>
          )}
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.()
                onDismiss()
              }}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-primary/20 cursor-pointer"
            >
              <RotateCcw className="size-3" />
              {toast.actionLabel}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <X className="size-3.5" />
        </button>
      </div>

      {/* Auto-dismiss progress hairline */}
      <div
        aria-hidden="true"
        style={{ animationDuration: `${toast.durationMs}ms` }}
        className="animate-toast-progress absolute bottom-0 left-0 h-[2px] w-full bg-primary/60"
      />
    </div>
  )
}
