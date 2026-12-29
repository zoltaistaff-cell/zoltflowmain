"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { ThemeToggle } from "@/components/theme-toggle"
import { PRIMARY_CTA_LABEL } from "@/lib/content"
import { Menu, X, ArrowRight, Command } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Solutions", href: "/#solutions", sectionId: "#solutions" },
  { label: "Industries", href: "/#industries", sectionId: "#industries" },
  { label: "How It Works", href: "/#process", sectionId: "#process" },
  { label: "About", href: "/#about", sectionId: "#about" },
  { label: "Contact", href: "/#contact", sectionId: "#contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0)

      if (pathname !== "/") {
        setActiveHref(pathname.startsWith("/industries") ? "/#industries" : null)
        return
      }

      const offset = 150
      let current: string | null = null
      for (const link of navLinks) {
        const el = document.querySelector(link.sectionId)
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
  }, [indicatorHref, pathname, syncPill])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string, href: string) => {
    setMobileOpen(false)
    if (pathname === "/") {
      const el = document.querySelector(sectionId)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    e.preventDefault()
    router.push(href)
  }

  const goToContact = () => {
    setMobileOpen(false)
    if (pathname === "/") {
      const el = document.querySelector("#contact")
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    router.push("/#contact")
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          mobileOpen
            ? "border-border/80 bg-background"
            : scrolled
              ? "border-border/80 bg-background/92 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgb(0_0_0/0.45)]"
              : "border-border/60 bg-background/80 backdrop-blur-xl"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
            aria-label="ZoltFlow home"
          >
            <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/70 bg-card surface-specular">
              <Image
                src="/icon-96x96.png"
                alt="ZoltFlow logo"
                width={28}
                height={28}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading text-base font-semibold tracking-tight text-foreground">
              ZoltFlow
            </span>
          </Link>

          <nav
            ref={navRef}
            onMouseLeave={() => setHoveredHref(null)}
            className="relative hidden items-center gap-1 rounded-full border border-border/60 bg-card/55 p-1 surface-specular lg:flex"
            aria-label="Primary navigation"
          >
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
                  onClick={(e) => handleNav(e, link.sectionId, link.href)}
                  className={cn(
                    "relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200",
                    isCurrent ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("zoltflow:open-command-palette"))}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-2.5 py-1 text-[11px] font-mono text-muted-foreground surface-specular transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
            >
              <Command className="size-3 text-primary" aria-hidden="true" />
              <span>K</span>
            </button>
            <ThemeToggle />
            <Magnetic strength={5} innerStrength={2.5}>
              <Button
                onClick={goToContact}
                size="sm"
                className="btn-sheen rounded-full px-4 text-xs font-medium tracking-wide shadow-xs transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <span data-magnetic-inner>{PRIMARY_CTA_LABEL}</span>
              </Button>
            </Magnetic>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-foreground surface-specular transition-colors hover:bg-muted cursor-pointer"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-primary/70 transition-transform duration-75"
        />
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-16 z-[60] flex flex-col overflow-y-auto bg-background lg:hidden animate-in fade-in duration-150"
        >
          <div aria-hidden="true" className="pointer-events-none h-px w-full champagne-hairline shrink-0" />
          <div className="flex flex-1 flex-col justify-between px-6 py-7">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation links">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.sectionId, link.href)}
                  className={cn(
                    "flex items-center justify-between border-b border-border/40 py-3.5 text-lg font-medium transition-colors",
                    activeHref === link.href ? "text-primary" : "text-foreground hover:text-primary"
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </a>
              ))}
              <Link
                href="/industries"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-border/40 py-3.5 text-lg font-medium text-foreground transition-colors hover:text-primary"
              >
                <span>All Industry Pages</span>
                <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </Link>
              <Link
                href="/apply"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-border/40 py-3.5 text-lg font-medium text-foreground transition-colors hover:text-primary"
              >
                <span>Detailed Intake Form</span>
                <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </Link>
            </nav>

            <div className="mt-8 space-y-4 border-t border-border/50 pt-6">
              <Button
                onClick={goToContact}
                size="lg"
                className="btn-sheen h-12 w-full rounded-full text-sm font-medium cursor-pointer"
              >
                {PRIMARY_CTA_LABEL}
              </Button>

              <div className="flex items-center justify-center gap-6 pt-2 text-xs text-muted-foreground">
                <Link href="/privacy" onClick={() => setMobileOpen(false)} className="hover:text-foreground">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" onClick={() => setMobileOpen(false)} className="hover:text-foreground">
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
