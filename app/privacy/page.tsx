import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ZoltFlow collects, uses, and safeguards client data. Built with privacy-first infrastructure for real estate professionals.",
  alternates: {
    canonical: "https://www.zoltflow.com/privacy",
  },
}

export default function PrivacyPage() {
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
          Data Governance &amp; Security
        </span>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight md:text-4xl text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-mono text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">1. Data Minimization &amp; Scope</h2>
            <p>
              We collect strictly operational parameters essential to the configuration and execution of autonomous lead qualification workflows (e.g., brokerage contact details, MLS listing identifiers, agent calendar availability, and caller communication timestamps). We do not collect or harvest client data beyond operational necessity.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">2. Client Confidentiality &amp; Encryption</h2>
            <p>
              Our automated systems do not store, monetize, or distribute sensitive client records. All data transmitted between lead acquisition channels, conversational intelligence models, and your CRM is encrypted in transit using TLS 1.3 and secured at rest with AES-256 standard encryption.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/40 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">3. Third-Party Platform Infrastructure</h2>
            <p>
              All system synchronizations (including Google Calendar, Follow Up Boss, Salesforce, and custom CRM endpoints) are executed through authenticated OAuth 2.0 or secure tokenized APIs with least-privilege permissions.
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
