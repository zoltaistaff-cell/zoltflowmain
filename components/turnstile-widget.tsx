"use client"

import * as React from "react"
import { useTheme } from "next-themes"

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          action?: string
          theme?: "light" | "dark" | "auto"
          size?: "normal" | "compact" | "flexible"
          callback?: (token: string) => void
          "expired-callback"?: () => void
          "error-callback"?: () => void
        }
      ) => string
      reset: (widgetId: string) => void
      remove: (widgetId: string) => void
    }
  }
}

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script"
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

interface TurnstileWidgetProps {
  action: "contact" | "intake"
  onTokenChange: (token: string) => void
  resetSignal?: number
}

export function TurnstileWidget({
  action,
  onTokenChange,
  resetSignal = 0,
}: TurnstileWidgetProps) {
  const { resolvedTheme } = useTheme()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const widgetIdRef = React.useRef<string | null>(null)
  const [statusMessage, setStatusMessage] = React.useState("")
  const siteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim()

  React.useEffect(() => {
    if (!siteKey || !containerRef.current) return

    let cancelled = false

    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return
      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current)
        } catch {
          // Ignore teardown errors
        }
        widgetIdRef.current = null
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        action,
        theme: resolvedTheme === "dark" ? "dark" : "light",
        size: "flexible",
        callback: (token) => {
          onTokenChange(token)
          setStatusMessage("Verification complete.")
        },
        "expired-callback": () => {
          onTokenChange("")
          setStatusMessage("Verification expired. Please complete it again.")
        },
        "error-callback": () => {
          onTokenChange("")
          setStatusMessage("Verification widget encountered an error. Please retry.")
        },
      })
    }

    const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null
    if (window.turnstile) {
      renderWidget()
    } else if (existing) {
      existing.addEventListener("load", renderWidget, { once: true })
    } else {
      const script = document.createElement("script")
      script.id = TURNSTILE_SCRIPT_ID
      script.src = TURNSTILE_SCRIPT_SRC
      script.async = true
      script.defer = true
      script.addEventListener("load", renderWidget, { once: true })
      script.addEventListener(
        "error",
        () => {
          if (!cancelled) {
            onTokenChange("")
            setStatusMessage("Could not load verification widget. Please check blockers or email us.")
          }
        },
        { once: true }
      )
      document.head.appendChild(script)
    }

    return () => {
      cancelled = true
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current)
        } catch {
          // Ignore teardown errors
        }
        widgetIdRef.current = null
      }
    }
  }, [action, onTokenChange, resolvedTheme, siteKey])

  React.useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      onTokenChange("")
      try {
        window.turnstile.reset(widgetIdRef.current)
      } catch {
        // Ignore reset errors
      }
    }
  }, [onTokenChange, resetSignal])

  if (!siteKey) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border/70 bg-background/50 px-3.5 py-2.5 text-xs text-muted-foreground"
      >
        Verification widget is not configured in this environment. Set{" "}
        <code className="font-mono text-foreground">NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> to enable submissions.
      </div>
    )
  }

  return (
    <div className="space-y-1.5">
      <div ref={containerRef} className="min-h-[65px] w-full" />
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  )
}
