import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { CONTACT_EMAIL, SITE_URL } from "@/lib/content"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ZoltFlow handles inquiry form submissions and business contact data.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-border/60 bg-card">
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

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Return</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-mono text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="rounded-xl border border-border/70 bg-card/50 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">1. Information collected on this website</h2>
            <p>
              When you submit a contact or intake form, we collect only the fields you provide: name, business email, company name, and optional industry, CRM platform, or workflow notes. Please do not submit client financial records, account numbers, or regulated personal data through web forms.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/50 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">2. How information is used</h2>
            <p>
              Form submissions are stored using our configured database provider (Supabase) solely to review your inquiry and follow up by email. We do not sell contact submissions to third parties. Basic aggregate page analytics are collected in production via Vercel Analytics.
            </p>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/50 p-6 sm:p-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">3. Client engagements and deletion requests</h2>
            <p>
              Security controls, data processing terms, retention periods, and third-party API permissions for active client projects are agreed separately in writing. To request access to or deletion of a website submission, contact{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>.
            </p>
          </section>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-border/60 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs text-muted-foreground hover:text-foreground">
            {CONTACT_EMAIL}
          </a>
        </div>
      </main>
    </div>
  )
}
