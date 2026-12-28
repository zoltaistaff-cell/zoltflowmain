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
                &ldquo;Top-producing brokers and property managers don&apos;t miss inquiries because they lack dedication. They miss them because closing deals demands full presence in the field. When an agent is hosting a walkthrough or negotiating an offer, responding to incoming calls right away is hard.&rdquo;
              </p>
              <p className="not-italic">
                &ldquo;Generic answering services rarely know your listings or qualification criteria. We started ZoltFlow to design focused, listing-aware intake and follow-up workflows that help teams respond consistently and hand off qualified conversations to licensed agents.&rdquo;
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
                Real Estate Focused
              </span>
            </div>
          </div>
        </Reveal>

        {/* 3 Pillars */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Faster First Response",
              body: "Responding promptly to new buyer and leasing inquiries generally improves the chance of connecting before a prospect moves on. We measure actual response times per deployment rather than promising a universal lift.",
            },
            {
              icon: Scale,
              title: "Guardrails & Brokerage Oversight",
              body: "Workflows are scoped around your brokerage rules, Fair Housing considerations, and disclosure boundaries. Final compliance review and contractual authority always remain with your managing broker.",
            },
            {
              icon: ShieldCheck,
              title: "Scoped Implementation",
              body: "Setup effort depends on your CRM, calendar, and messaging tools. We test workflows in a sandbox with your team before live rollout and document known limitations and escalation paths.",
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
