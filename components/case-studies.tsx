import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { RoiEstimator } from "@/components/roi-estimator"
import { Clock, TrendingUp, PhoneCall, CalendarCheck } from "lucide-react"

const focusAreas = [
  {
    icon: Clock,
    metricLabel: "Baseline First",
    label: "Response Latency",
    description: "Track how long after-hours and overflow inquiries currently wait before a team member replies, then measure post-pilot changes.",
  },
  {
    icon: PhoneCall,
    metricLabel: "Coverage Gap",
    label: "After-Hours Intake",
    description: "Identify inquiries arriving outside office hours where structured acknowledgment and intake could reduce dropped conversations.",
  },
  {
    icon: CalendarCheck,
    metricLabel: "Handoff Quality",
    label: "Showing Readiness",
    description: "Capture consistent buyer or leasing details upfront so agents spend less time repeating basic qualification questions.",
  },
  {
    icon: TrendingUp,
    metricLabel: "To Be Measured",
    label: "Agent Time Saved",
    description: "Pilot results and hours saved vary by team size and lead mix — no published case-study metrics are claimed yet.",
  },
]

export function CaseStudies() {
  return (
    <section id="results" className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Measurement Approach
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              What we baseline before claiming results.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              We do not publish unverified outcome metrics or customer testimonials on this site. During a pilot, we agree on four operational baselines to measure against your real inquiry volume.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((item, idx) => (
            <Reveal key={item.label} delayMs={idx * 70} className="flex">
              <SpecularCard className="w-full p-6 sm:p-7">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                      <item.icon className="size-5" />
                    </div>
                    <p className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                      {item.metricLabel}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/65">
                      Pilot Metric (TBD)
                    </span>
                    <span className="size-1.5 rounded-full bg-primary/45 transition-colors group-hover/spec:bg-primary" />
                  </div>
                </div>
              </SpecularCard>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <RoiEstimator />
        </Reveal>

        <Reveal delayMs={140}>
          <div className="relative mt-10 overflow-hidden rounded-xl border border-primary/25 bg-card/70 p-6 sm:p-7 text-center surface-specular">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
            <p className="mx-auto max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Evidence Status:</span> Verified customer case studies, live integration benchmarks, and security documentation are follow-up deliverables prior to any production commitment — not implied by this marketing site.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
