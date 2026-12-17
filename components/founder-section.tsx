import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { ShieldCheck, Zap, Scale } from "lucide-react"

export function FounderSection() {
  return (
    <section className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Founder&apos;s Perspective
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Why we engineered ZoltFlow.
            </h2>

            <div className="mt-8 space-y-6 border-l-2 border-primary/45 pl-6 sm:pl-8 text-sm sm:text-base leading-relaxed text-muted-foreground italic">
              <p>
                &ldquo;Top-producing brokers and property managers don&apos;t miss inquiries because they lack dedication. They miss them because closing multi-million dollar deals demands full presence in the field. When an agent is hosting a walkthrough or negotiating an offer, answering incoming calls in 60 seconds is physically impossible.&rdquo;
              </p>
              <p className="not-italic">
                &ldquo;Traditional call centers don&apos;t work — they don&apos;t know your listings, they can&apos;t qualify serious buyers, and they read scripted nonsense. We built ZoltFlow to give independent brokerages and elite teams an autonomous, listing-aware ISA that never sleeps, never forgets qualifying criteria, and ensures every inbound lead is captured immediately.&rdquo;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
              <div>
                <p className="font-heading text-base font-semibold tracking-tight text-foreground">
                  David Zolt
                </p>
                <p className="mt-0.5 text-xs tracking-wide text-muted-foreground">
                  AI Automation Architect &amp; Founder, ZoltFlow
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-primary/85">
                Private Client Infrastructure
              </span>
            </div>
          </div>
        </Reveal>

        {/* 3 Pillars */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Speed-to-Lead Asymmetry",
              body: "Industry data proves contacting a real estate prospect within 5 minutes results in a 100x higher connection rate. Seconds matter.",
            },
            {
              icon: Scale,
              title: "Asset Protection & Compliance",
              body: "Our systems are strictly bounded by Fair Housing rules and brokerage privacy standards. No unauthorized commitments.",
            },
            {
              icon: ShieldCheck,
              title: "Zero Operational Friction",
              body: "Your staff never needs to learn complex software. We configure the pipelines, sync your existing CRM, and verify end-to-end reliability.",
            },
          ].map((pillar, idx) => (
            <Reveal key={pillar.title} delayMs={idx * 80} className="flex">
              <SpecularCard className="w-full p-6">
                <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                  <pillar.icon className="size-4" />
                </div>
                <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </SpecularCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
