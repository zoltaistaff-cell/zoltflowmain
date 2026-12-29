"use client"

import Image from "next/image"
import Link from "next/link"
import { Copy } from "lucide-react"
import { useToast } from "@/components/ui/toast-stack"
import { CONTACT_EMAIL, INDUSTRIES, PRIMARY_CTA_LABEL } from "@/lib/content"

export function SiteFooter() {
  const { pushToast } = useToast()

  const copyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL)
    pushToast({
      title: "Email copied",
      description: CONTACT_EMAIL,
      tone: "success",
    })
  }

  return (
    <footer className="border-t border-border/70 bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
              <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-card">
                <Image
                  src="/icon-96x96.png"
                  alt="ZoltFlow logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="font-heading text-base font-semibold tracking-tight text-foreground">
                ZoltFlow
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-xs sm:text-sm leading-relaxed text-muted-foreground">
              AI workflow automation for high-value businesses. We build systems for inquiry handling, qualification, follow-up, scheduling, and CRM operations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Navigation
              </h2>
              <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                <li>
                  <Link href="/#solutions" className="text-muted-foreground transition-colors hover:text-foreground">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="text-muted-foreground transition-colors hover:text-foreground">
                    Industries
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="text-muted-foreground transition-colors hover:text-foreground">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-muted-foreground transition-colors hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Industries
              </h2>
              <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                {INDUSTRIES.slice(0, 5).map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {industry.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/industries" className="font-medium text-primary hover:underline underline-offset-4">
                    View all
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Direct &amp; Legal
              </h2>
              <ul className="mt-4 grid gap-2.5 text-xs sm:text-sm">
                <li className="flex items-center gap-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="truncate text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex size-6 shrink-0 items-center justify-center rounded border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
                  >
                    <Copy className="size-3" aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <Link href="/#contact" className="text-muted-foreground transition-colors hover:text-foreground">
                    {PRIMARY_CTA_LABEL}
                  </Link>
                </li>
                <li>
                  <Link href="/apply" className="text-muted-foreground transition-colors hover:text-foreground">
                    Intake Form
                  </Link>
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ZoltFlow. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Workflow automation only. Not financial, investment, lending, or legal advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
