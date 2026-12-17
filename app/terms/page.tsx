import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service governing ZoltFlow AI automation and lead infrastructure for real estate brokerages.",
  alternates: {
    canonical: "https://www.zoltflow.com/terms",
  },
}

export default function TermsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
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

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Return</span>
            </Link>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Operational Agreement
        </span>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight md:text-4xl text-foreground">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs font-mono text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">1. System Provisioning &amp; Scope</h2>
            <p>
              ZoltFlow designs, configures, deploys, and maintains autonomous conversational pipelines and scheduling workflows for real estate brokers and property managers. All systems are delivered as turnkey infrastructure with agreed operational boundaries and escalation triggers.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">2. Regulatory &amp; Fair Housing Compliance</h2>
            <p>
              Clients agree to provide accurate, up-to-date listing details, disclosure requirements, and operational rules. The client is responsible for ensuring that all automated customer-facing communications adhere to applicable federal, state, and local real estate marketing regulations and Fair Housing mandates.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">3. System Autonomy &amp; Supervision</h2>
            <p>
              While our systems execute autonomous lead qualification and calendar scheduling with enterprise precision, ultimate deal oversight, contractual execution, and brokerage licensing compliance remain with the client&apos;s managing broker.
            </p>
          </section>
        </div>

        <div className="mt-16 border-t border-border/60 pt-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
          >
            <ArrowLeft className="size-4" /> Back to home
          </Link>
          <a
            href="mailto:zolt.ai.staff@gmail.com"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            zolt.ai.staff@gmail.com
          </a>
        </div>
      </article>
    </main>
  )
}
