import { Card } from "@/components/ui/card"
import { PhoneCall, CalendarCheck, MessageSquareText, Shield, Sparkles, Workflow } from "lucide-react"

export function OffersBento() {
  return (
    <section id="services" className="border-b border-border/70 bg-background/50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Architecture &amp; Solutions
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            Three core systems that convert missed calls into closed transactions.
          </h2>
          <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Engineered specifically for real estate operators who cannot afford delayed response times or disjointed client experiences.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Feature - 2 cols on md */}
          <Card className="flex flex-col justify-between border-border/70 bg-card/60 p-8 sm:p-10 md:col-span-2 transition-all duration-300 hover:border-primary/40 hover:bg-card/80">
            <div>
              <div className="mb-6 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                <PhoneCall className="size-5" />
              </div>
              <span className="ml-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Flagship Pipeline
              </span>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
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
                    <div className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Secondary 1 */}
          <Card className="flex flex-col justify-between border-border/70 bg-card/60 p-8 transition-all duration-300 hover:border-primary/40 hover:bg-card/80">
            <div>
              <div className="mb-6 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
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
          </Card>

          {/* Secondary 2 */}
          <Card className="flex flex-col justify-between border-border/70 bg-card/60 p-8 transition-all duration-300 hover:border-primary/40 hover:bg-card/80">
            <div>
              <div className="mb-6 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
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
          </Card>

          {/* Secondary 3 spanning 2 cols or 1 col */}
          <Card className="flex flex-col justify-between border-border/70 bg-card/60 p-8 md:col-span-2 transition-all duration-300 hover:border-primary/40 hover:bg-card/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <MessageSquareText className="size-5" />
                </div>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                  Custom Knowledge &amp; Guardrails
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Your AI is trained strictly on your brokerage’s listings, pricing guidelines, HOA rules, and disclosure standards. It never hallucinates property specifications.
                </p>
              </div>
              <div className="shrink-0 rounded-lg border border-border/60 bg-background/50 p-4 text-xs font-mono text-muted-foreground">
                <p className="text-foreground font-semibold">Strict Guardrails</p>
                <p className="mt-1">Zero unauthorized quotes</p>
                <p>Audited conversation logs</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
