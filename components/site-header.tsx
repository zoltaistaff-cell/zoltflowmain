"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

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
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="ZoltFlow home"
        >
          <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-card">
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

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/apply"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            Apply
          </Link>
          <div className="h-4 w-px bg-border/60" />
          <ThemeToggle />
          <Button
            onClick={scrollToContact}
            size="sm"
            className="rounded-full px-4 text-xs font-medium tracking-wide shadow-xs transition-all duration-300 hover:shadow-md cursor-pointer"
          >
            Book a Call
          </Button>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/50 text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay / Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-50 flex flex-col bg-background/95 backdrop-blur-2xl md:hidden animate-in fade-in duration-200">
          <div className="flex flex-1 flex-col justify-between px-6 py-8">
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                Navigation
              </p>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="flex items-center justify-between rounded-lg py-3 text-lg font-medium text-foreground transition-colors hover:text-primary border-b border-border/30"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="size-4 text-muted-foreground" />
                </a>
              ))}
              <Link
                href="/apply"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg py-3 text-lg font-medium text-foreground transition-colors hover:text-primary border-b border-border/30"
              >
                <span>Apply (Private Intake)</span>
                <ArrowRight className="size-4 text-muted-foreground" />
              </Link>
            </nav>

            <div className="space-y-4 pt-6">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="w-full rounded-full text-sm font-medium cursor-pointer"
              >
                Book Discovery Call
              </Button>
              <div className="flex items-center justify-center gap-6 pt-2 text-xs text-muted-foreground">
                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
                <span>•</span>
                <Link
                  href="/terms"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
