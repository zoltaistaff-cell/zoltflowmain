"use client"

import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { ArrowRight } from "lucide-react"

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
      "Quarterly pipeline optimization & executive performance review",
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
    <section id="pricing" className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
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
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {tiers.map((tier, idx) => (
            <Reveal key={tier.name} delayMs={idx * 90} className="flex">
              <SpecularCard featured={tier.featured} className="w-full p-8 sm:p-10">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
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

                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">
                      Deployment Deliverables
                    </p>
                    <ul className="grid gap-3.5">
                      {tier.features.map((feature, featureIdx) => (
                        <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90">
                          <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <AnimatedCheck delayMs={featureIdx * 65} className="size-2.5" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 border-t border-border/60 pt-6">
                    <Magnetic strength={tier.featured ? 6 : 4} innerStrength={3} className="w-full">
                      <Button
                        onClick={scrollToContact}
                        variant={tier.featured ? "default" : "outline"}
                        size="lg"
                        className={`group h-12 w-full rounded-full text-sm font-medium tracking-wide cursor-pointer ${
                          tier.featured ? "btn-sheen shadow-sm hover:shadow-md" : "surface-specular"
                        }`}
                      >
                        <span data-magnetic-inner className="inline-flex items-center gap-2">
                          {tier.cta}
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Button>
                    </Magnetic>
                    <p className="mt-3 text-center text-xs text-muted-foreground">
                      Scoped during your 15-minute operational briefing
                    </p>
                  </div>
                </div>
              </SpecularCard>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-12 rounded-xl border border-border/70 bg-card/50 p-6 text-center surface-specular">
            <p className="text-xs sm:text-sm text-muted-foreground">
              Need enterprise bespoke configuration for multi-office brokerages?{" "}
              <button
                onClick={scrollToContact}
                className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary cursor-pointer"
              >
                Discuss custom enterprise deployment
              </button>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
