import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { PhoneCall, CalendarCheck, MessageSquareText, Shield, Sparkles, Workflow } from "lucide-react"

export function OffersBento() {
  return (
    <section id="services" className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Intended Deployment Scope
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Four core layers from inquiry to qualified human handoff.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Designed for real estate buyer, leasing, and showing teams that want consistent intake and follow-up before passing conversations to licensed agents. Live connectors and channel scope are confirmed per engagement.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Feature - 2 cols on md */}
          <Reveal className="md:col-span-2 flex" delayMs={60}>
            <SpecularCard featured className="w-full p-8 sm:p-10">
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="inline-flex size-11 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary surface-specular">
                      <PhoneCall className="size-5" />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-wider text-primary/90 font-mono">
                      Primary Workflow Scope
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                    Inbound Buyer &amp; Leasing Qualification
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                    Intended to help cover after-hours and overflow inquiries via configured voice, SMS, or web channels. Collects buying or leasing criteria, timeframe, and financing context, then routes a structured summary to your team or offers available showing windows where calendar access allows.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { title: "Fast First Response (Target)", desc: "Aims to acknowledge new inquiries quickly instead of voicemail" },
                      { title: "Structured Qualification", desc: "Budget, timeline, property type, and leasing/buyer intent" },
                      { title: "Showing Coordination", desc: "Proposed calendar sync where Google, Outlook, or CRM APIs support it" },
                      { title: "Human Escalation", desc: "Flags high-value, complex, or uncertain inquiries for an agent" },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-3">
                        <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        <div>
                          <p className="text-xs font-semibold tracking-wide text-foreground">{item.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpecularCard>
          </Reveal>

          {/* Secondary 1 */}
          <Reveal className="flex" delayMs={120}>
            <SpecularCard className="w-full p-8">
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                    <CalendarCheck className="size-5" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                    Showing &amp; Tour Management
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Automated reminders and clear rescheduling prompts are designed to reduce missed appointments and cut back-and-forth phone tag — though no workflow can eliminate no-shows entirely.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <Shield className="size-3.5 text-primary" />
                    <span>Calendar sync scoped to your platform APIs</span>
                  </div>
                </div>
              </div>
            </SpecularCard>
          </Reveal>

          {/* Secondary 2 */}
          <Reveal className="flex" delayMs={180}>
            <SpecularCard className="w-full p-8">
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                    <Workflow className="size-5" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                    Follow-Up &amp; Re-Engagement Workflows
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Scoped follow-up cadences keep open buyer and leasing inquiries moving with concise check-ins and handoff triggers when a prospect replies — subject to your messaging consent and opt-out rules.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <Sparkles className="size-3.5 text-primary" />
                    <span>Supports consistent team follow-up</span>
                  </div>
                </div>
              </div>
            </SpecularCard>
          </Reveal>

          {/* Secondary 3 spanning 2 cols */}
          <Reveal className="md:col-span-2 flex" delayMs={240}>
            <SpecularCard className="w-full p-8">
              <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                    <MessageSquareText className="size-5" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                    Knowledge Boundaries, Limitations &amp; Escalation
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    Intended to ground responses in brokerage-approved listings, pricing guidance, HOA notes, and disclosure rules. AI systems can still misinterpret edge cases or make mistakes, so binding terms, legal disclosures, unusual pricing, and uncertain questions are designed to escalate to a licensed human rather than be answered autonomously.
                  </p>
                </div>
                <div className="shrink-0 rounded-lg border border-border/70 bg-background/70 p-4 text-xs font-mono text-muted-foreground surface-specular">
                  <p className="font-semibold text-foreground">Planned Guardrails</p>
                  <p className="mt-1.5">Human review for edge cases</p>
                  <p>No binding quotes or legal advice</p>
                </div>
              </div>
            </SpecularCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
