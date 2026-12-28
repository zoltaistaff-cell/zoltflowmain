"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, ArrowRight, Command } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#automation-studio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  })

  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  const indicatorHref = hoveredHref ?? activeHref

  const syncPill = useCallback((href: string | null) => {
    const navEl = navRef.current
    if (!navEl || !href) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }))
      return
    }
    const target = linkRefs.current[href]
    if (!target) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }))
      return
    }
    setPillStyle({
      left: target.offsetLeft,
      width: target.offsetWidth,
      opacity: 1,
    })
  }, [])

  useEffect(() => {
    syncPill(indicatorHref)
  }, [indicatorHref, syncPill])

  // Track scroll position & active section via scroll-spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0)

      const offset = 140
      let current: string | null = null
      for (const link of navLinks) {
        const el = document.querySelector(link.href)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= offset && rect.bottom > offset) {
          current = link.href
          break
        }
      }
      setActiveHref(current)
    }

    const handleResize = () => syncPill(indicatorHref)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [indicatorHref, syncPill])

  // Close mobile drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = `/${href}`
    }
  }

  const scrollToContact = () => {
    setMobileOpen(false)
    const el = document.querySelector("#contact")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = "/#contact"
    }
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          mobileOpen
            ? "border-border/80 bg-background"
            : scrolled
              ? "border-border/80 bg-background/90 backdrop-blur-xl shadow-[0_8px_30px_-18px_oklch(0_0_0/0.65)]"
              : "border-border/50 bg-background/75 backdrop-blur-xl"
        )}
      >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="ZoltFlow home"
        >
          <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/70 bg-card surface-specular">
            <Image
              src="/logo.png"
              alt="ZoltFlow logo"
              width={26}
              height={26}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-heading text-base font-semibold tracking-tight text-foreground">
            ZoltFlow
          </span>
        </Link>

        {/* Desktop Navigation with Sliding Architectural Pill */}
        <nav
          ref={navRef}
          onMouseLeave={() => setHoveredHref(null)}
          className="relative hidden items-center gap-1 rounded-full border border-border/60 bg-card/50 p-1 surface-specular md:flex"
          aria-label="Main Navigation"
        >
          {/* Sliding pill indicator */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${pillStyle.left - 4}px)`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
            className="pointer-events-none absolute left-1 top-1 bottom-1 rounded-full border border-primary/25 bg-primary/12 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.34,1.35,0.64,1)]"
          />

          {navLinks.map((link) => {
            const isCurrent = indicatorHref === link.href
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el
                }}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onClick={(e) => handleNav(e, link.href)}
                className={cn(
                  "relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-200",
                  isCurrent ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("zoltflow:open-command-palette"))}
            aria-label="Open command palette"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-2.5 py-1 text-[11px] font-mono text-muted-foreground surface-specular transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
          >
            <Command className="size-3 text-primary" />
            <span>K</span>
          </button>
          <Link
            href="/apply"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            Apply
          </Link>
          <div className="h-4 w-px bg-border/60" />
          <ThemeToggle />
          <Magnetic strength={5} innerStrength={2.5}>
            <Button
              onClick={scrollToContact}
              size="sm"
              className="btn-sheen rounded-full px-4 text-xs font-medium tracking-wide shadow-xs transition-all duration-300 hover:shadow-md cursor-pointer"
            >
              <span data-magnetic-inner className="inline-flex items-center gap-1.5">
                Request a Briefing
              </span>
            </Button>
          </Magnetic>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-foreground surface-specular transition-colors hover:bg-muted cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Razor-thin scroll progress bar */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-primary/70 transition-transform duration-75"
      />
    </header>

    {/* Mobile Menu Drawer — rendered outside <header> so backdrop-filter never traps fixed positioning */}
    {mobileOpen && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed inset-0 top-16 z-[60] flex flex-col overflow-y-auto bg-background md:hidden animate-in fade-in duration-200"
      >
        <div aria-hidden="true" className="pointer-events-none h-px w-full champagne-hairline shrink-0" />
        <div className="flex flex-1 flex-col justify-between px-6 py-7">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </p>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={cn(
                  "flex items-center justify-between border-b border-border/40 py-3.5 text-lg font-medium transition-colors",
                  activeHref === link.href ? "text-primary" : "text-foreground hover:text-primary"
                )}
              >
                <span>{link.label}</span>
                <ArrowRight className="size-4 text-muted-foreground" />
              </a>
            ))}
            <Link
              href="/apply"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between border-b border-border/40 py-3.5 text-lg font-medium text-foreground transition-colors hover:text-primary"
            >
              <span>Apply (Private Intake)</span>
              <ArrowRight className="size-4 text-muted-foreground" />
            </Link>
          </nav>

          <div className="mt-8 space-y-4 border-t border-border/50 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                window.dispatchEvent(new Event("zoltflow:open-command-palette"))
              }}
              className="flex w-full items-center justify-between rounded-xl border border-border/80 bg-card/70 px-4 py-3 text-xs font-medium text-muted-foreground surface-specular transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Command className="size-3.5 text-primary" />
                Quick Search &amp; Actions
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                ⌘K
              </span>
            </button>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="btn-sheen h-12 w-full rounded-full text-sm font-medium cursor-pointer"
            >
              Request a Briefing
            </Button>

            <div className="flex items-center justify-center gap-6 pt-2 text-xs text-muted-foreground">
              <Link
                href="/privacy"
                onClick={() => setMobileOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <span>•</span>
              <Link
                href="/terms"
                onClick={() => setMobileOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}
