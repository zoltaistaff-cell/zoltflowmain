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
              Architecture &amp; Solutions
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Four integrated pillars that convert missed calls into closed transactions.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Engineered specifically for real estate operators who cannot afford delayed response times or disjointed client experiences.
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
                      Flagship Pipeline
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                    Autonomous 24/7 Inbound Lead Capture
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                    When prospects inquire after business hours or while your team is on property walkthroughs, our AI answers instantly via voice and SMS. It engages in natural conversation, parses buying or leasing criteria, captures pre-approval status, and books the tour immediately.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { title: "Zero Lag Response", desc: "Answers within 3 rings or 10 seconds on SMS" },
                      { title: "Deep Qualification", desc: "Budget, timeline, property type, and intent captured" },
                      { title: "Direct Calendar Sync", desc: "Matches available agent showing windows" },
                      { title: "VIP Escalation", desc: "Routes high-net-worth inquiries directly to your phone" },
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
                    Automated multi-channel confirmations and intelligent calendar coordination eliminate no-shows. Prospects can modify appointments seamlessly without phone tag.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <Shield className="size-3.5 text-primary" />
                    <span>Synchronized with Google, Outlook, &amp; CRM</span>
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
                    Reactivation &amp; Nurture Sequences
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Leads that went quiet are systematically reactivated through contextual market updates, listing alerts, and personalized re-engagement workflows.
                  </p>
                </div>

                <div className="mt-8 border-t border-border/60 pt-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                    <Sparkles className="size-3.5 text-primary" />
                    <span>Reclaim dormant CRM pipeline value</span>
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
                    Custom Knowledge &amp; Guardrails
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    Your AI is trained strictly on your brokerage&apos;s listings, pricing guidelines, HOA rules, and disclosure standards. It never hallucinates property specifications.
                  </p>
                </div>
                <div className="shrink-0 rounded-lg border border-border/70 bg-background/70 p-4 text-xs font-mono text-muted-foreground surface-specular">
                  <p className="font-semibold text-foreground">Strict Guardrails</p>
                  <p className="mt-1.5">Zero unauthorized quotes</p>
                  <p>Audited conversation logs</p>
                </div>
              </div>
            </SpecularCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
