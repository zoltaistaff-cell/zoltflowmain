import { ShieldCheck, Zap, Scale } from "lucide-react"

export function FounderSection() {
  return (
    <section className="border-b border-border/70 bg-background/50">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Founder&apos;s Perspective
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            Why we engineered ZoltFlow.
          </h2>

          <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-muted-foreground border-l-2 border-primary/40 pl-6 sm:pl-8 italic">
            <p>
              &ldquo;Top-producing brokers and property managers don&apos;t miss inquiries because they lack dedication. They miss them because closing multi-million dollar deals demands full presence in the field. When an agent is hosting a walkthrough or negotiating an offer, answering incoming calls in 60 seconds is physically impossible.&rdquo;
            </p>
            <p className="not-italic">
              &ldquo;Traditional call centers don&apos;t work — they don&apos;t know your listings, they can&apos;t qualify serious buyers, and they read scripted nonsense. We built ZoltFlow to give independent brokerages and elite teams an autonomous, listing-aware ISA that never sleeps, never forgets qualifying criteria, and ensures every inbound lead is captured immediately.&rdquo;
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border/60 pt-6">
            <div>
              <p className="font-heading text-base font-semibold tracking-tight text-foreground">
                David Zolt
              </p>
              <p className="text-xs text-muted-foreground tracking-wide mt-0.5">
                AI Automation Architect &amp; Founder, ZoltFlow
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary/80">
              Private Client Infrastructure
            </span>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-border/70 bg-card/40 p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <Zap className="size-4" />
            </div>
            <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
              Speed-to-Lead Asymmetry
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Industry data proves contacting a real estate prospect within 5 minutes results in a 100x higher connection rate. Seconds matter.
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-card/40 p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <Scale className="size-4" />
            </div>
            <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
              Asset Protection &amp; Compliance
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Our systems are strictly bounded by Fair Housing rules and brokerage privacy standards. No unauthorized commitments.
            </p>
          </div>

          <div className="rounded-xl border border-border/70 bg-card/40 p-6 transition-colors hover:border-primary/40">
            <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <ShieldCheck className="size-4" />
            </div>
            <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
              Zero Operational Friction
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Your staff never needs to learn complex software. We configure the pipelines, sync your existing CRM, and verify end-to-end reliability.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
