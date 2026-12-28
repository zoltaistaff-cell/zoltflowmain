import type { Metadata } from "next"
import { IntakeForm } from "@/components/intake-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { PhoneCall, ShieldCheck, Clock, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Private Deployment Intake",
  description:
    "Request a scoping briefing for ZoltFlow's real estate inquiry-to-qualification-to-handoff workflow automation.",
  alternates: {
    canonical: "https://www.zoltflow.com/apply",
  },
}

const trustItems = [
  {
    icon: PhoneCall,
    title: "Structured Inbound Intake",
    body: "Designed to help capture buyer, tenant, and seller inquiries when staff are unavailable — exact channel coverage is scoped per team.",
  },
  {
    icon: Clock,
    title: "Qualification & Showing Handoff",
    body: "Intended to collect core criteria and route summaries or showing options to your agents where CRM/calendar APIs allow.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance Scoping",
    body: "Data handling, escalation rules, Fair Housing considerations, and vendor security controls are reviewed before any production rollout.",
  },
]

export default function ApplyPage() {
  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-background text-foreground">
      {/* Subtle top champagne ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% -10%, color-mix(in oklch, var(--primary) 8%, transparent), transparent 75%)",
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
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

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Body */}
      <section className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-10 lg:grid-cols-2 lg:gap-16 lg:pt-16">
        {/* Value anchoring */}
        <div className="flex flex-col justify-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Scoping Intake Request
          </span>
          <h1 className="mt-4 text-balance font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl">
            Inquiry-to-handoff workflows for real estate teams.
          </h1>
          <p className="mt-6 max-w-md text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Tell us about your brokerage, current CRM, and approximate inquiry volume. Submitting this form requests a manual review and email follow-up within 24 business hours — it does not instantly book a call or activate live integrations.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {trustItems.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                  <item.icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-base font-medium text-foreground">{item.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Intake card */}
        <div className="flex flex-col justify-center">
          <IntakeForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/70 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <span>&copy; {new Date().getFullYear()} ZoltFlow. Confidential &amp; Proprietary.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <span>•</span>
            <a href="mailto:zolt.ai.staff@gmail.com" className="hover:text-foreground transition-colors">
              zolt.ai.staff@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
