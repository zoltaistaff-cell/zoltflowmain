"use client"

import Image from "next/image"
import Link from "next/link"
import { Copy } from "lucide-react"
import { useToast } from "@/components/ui/toast-stack"

export function SiteFooter() {
  const { pushToast } = useToast()

  const copyEmail = () => {
    navigator.clipboard?.writeText("zolt.ai.staff@gmail.com")
    pushToast({
      title: "Email copied to clipboard",
      description: "zolt.ai.staff@gmail.com",
      tone: "success",
    })
  }

  return (
    <footer className="border-t border-border/70 bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
              <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-card">
                <Image
                  src="/logo.png"
                  alt="ZoltFlow logo"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <span className="font-heading text-base font-semibold tracking-tight text-foreground">
                ZoltFlow
              </span>
            </Link>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Inquiry-to-qualification-to-handoff workflow automation designed primarily for real estate buyer, leasing, and showing teams. Live integrations and service levels are scoped per engagement.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">
                Navigation
              </h3>
              <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                <li>
                  <a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#automation-studio" className="text-muted-foreground transition-colors hover:text-foreground">
                    Automation Studio
                  </a>
                </li>
                <li>
                  <a href="#process" className="text-muted-foreground transition-colors hover:text-foreground">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-muted-foreground transition-colors hover:text-foreground">
                    Investment
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                    FAQ
                  </a>
                </li>
                <li>
                  <Link href="/apply" className="text-primary transition-colors hover:text-primary/80 font-medium">
                    Apply Now &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">
                Direct &amp; Legal
              </h3>
              <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                <li className="flex items-center gap-2">
                  <a
                    href="mailto:zolt.ai.staff@gmail.com"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    zolt.ai.staff@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex size-6 items-center justify-center rounded border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
                  >
                    <Copy className="size-3" />
                  </button>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground transition-colors hover:text-foreground">
                    Request a Briefing
                  </a>
                </li>
                <li>
                  <Link href="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-muted-foreground transition-colors hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ZoltFlow. All rights reserved.</p>
          <p className="font-mono text-[11px] text-muted-foreground/60">
            Real estate primary • Scoped per deployment
          </p>
        </div>
      </div>
    </footer>
  )
}
