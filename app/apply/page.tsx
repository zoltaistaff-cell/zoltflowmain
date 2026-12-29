import type { Metadata } from "next"
import { IntakeForm } from "@/components/intake-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { PhoneCall, ShieldCheck, Clock, ArrowLeft } from "lucide-react"
import { CONTACT_EMAIL, SITE_URL } from "@/lib/content"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Scoping Intake",
  description:
    "Submit a scoping intake request for ZoltFlow workflow automation across real estate, advisory, mortgage, insurance, investment, luxury, and professional services.",
  alternates: {
    canonical: `${SITE_URL}/apply`,
  },
}

const intakeItems = [
  {
    icon: PhoneCall,
    title: "Structured inquiry handling",
    body: "Capture buyer, client, or prospect details consistently across your configured channels.",
  },
  {
    icon: Clock,
    title: "Clear routing and scheduling",
    body: "Organize handoffs and consultation requests around compatible CRM and calendar tools.",
  },
  {
    icon: ShieldCheck,
    title: "Human oversight by design",
    body: "Compliance boundaries, escalation rules, and data handling are reviewed before launch.",
  },
]

export default function ApplyPage() {
  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% -10%, color-mix(in srgb, var(--primary) 9%, transparent), transparent 75%)",
        }}
      />

      <header className="relative z-10 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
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

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-12 lg:grid-cols-2 lg:gap-16 lg:pt-16">
        <div className="flex flex-col justify-center">
          <h1 className="font-heading text-fluid-hero text-balance font-semibold text-foreground">
            Request a workflow scoping call.
          </h1>
          <p className="mt-5 max-w-md text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Tell us about your team, primary software stack, and approximate inquiry volume. Submitting this form requests an email follow-up within one business day and does not book a slot immediately.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {intakeItems.map((item) => (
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

        <div className="flex flex-col justify-center">
          <IntakeForm />
        </div>
      </main>

      <footer className="relative z-10 border-t border-border/70 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <span>&copy; {new Date().getFullYear()} ZoltFlow.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground transition-colors">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
