"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"

const tiers = [
  {
    name: "AI Inbound & Lead Capture",
    badge: "Recommended Starting Point",
    summary: "Complete autonomous inquiry handling, prospect qualification, and showing booking.",
    features: [
      "24/7 Voice & SMS inbound inquiry answering",
      "Dynamic prospect qualification (budget, timeframe, pre-approval)",
      "Direct calendar synchronization for property showings",
      "Immediate VIP agent escalation for luxury prospects",
      "CRM sync (Follow Up Boss, Salesforce, etc.)",
      "Full team onboarding & 30 days dedicated tuning",
    ],
    cta: "Deploy Lead Capture",
    featured: true,
  },
  {
    name: "Full Pipeline Orchestration",
    badge: "Complete Brokerage Suite",
    summary: "End-to-end operational suite including automated re-engagement and nurture loops.",
    features: [
      "Everything included in AI Inbound & Lead Capture",
      "Automated tour reminder & confirmation loop",
      "Dormant lead reactivation campaigns",
      "Neighborhood market update sequences",
      "Multi-agent round-robin routing logic",
      "Quarterly pipeline optimization & quarterly review",
    ],
    cta: "Request Pipeline Architecture",
    featured: false,
  },
]

export function Pricing() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="pricing" className="border-b border-border/70 bg-background/50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Investment Structure
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            Transparent architecture tailored to your inquiry volume.
          </h2>
          <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Every deployment is calibrated to your transaction cadence, software stack, and market area. Zero lock-in contracts; performance-driven partnership.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative flex flex-col justify-between p-8 sm:p-10 transition-all duration-300 ${
                tier.featured
                  ? "border-primary/50 bg-card/90 shadow-md ring-1 ring-primary/30"
                  : "border-border/70 bg-card/50 hover:border-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-primary font-medium">
                    {tier.badge}
                  </span>
                  {tier.featured && (
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                      Most Selected
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tier.summary}
                </p>

                <div className="my-8 border-t border-border/60" />

                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80 mb-4">
                  Deployment Deliverables
                </p>
                <ul className="grid gap-3.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90">
                      <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-2.5" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-border/60">
                <Button
                  onClick={scrollToContact}
                  variant={tier.featured ? "default" : "outline"}
                  size="lg"
                  className="group w-full h-12 rounded-full text-sm font-medium tracking-wide cursor-pointer"
                >
                  {tier.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Scoped during your 15-minute operational briefing
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border/70 bg-card/30 p-6 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Need enterprise bespoke configuration for multi-office brokerages?{" "}
            <button
              onClick={scrollToContact}
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors cursor-pointer"
            >
              Discuss custom enterprise deployment
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
