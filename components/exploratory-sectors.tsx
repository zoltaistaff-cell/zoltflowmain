import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { FolderKanban, MapPin, CalendarClock, FileCheck2 } from "lucide-react"

const hypotheses = [
  {
    icon: FolderKanban,
    title: "Estimate-Request Categorization",
    description:
      "Hypothesis to validate: structuring incoming service or supply requests by job type, urgency, and basic project details before they reach your coordinator.",
  },
  {
    icon: MapPin,
    title: "Location-Aware Routing",
    description:
      "Hypothesis to validate: flagging service area, branch, or territory alongside your existing dispatch or CRM tools to assist routing decisions.",
  },
  {
    icon: CalendarClock,
    title: "Scheduling Handoff",
    description:
      "Hypothesis to validate: collecting preferred visit windows and passing a clean summary to the person or system that confirms on-site slots.",
  },
  {
    icon: FileCheck2,
    title: "Quote Follow-Up",
    description:
      "Hypothesis to validate: sending timed check-ins on open estimates after a human approves pricing — without altering quotes or making binding commitments.",
  },
]

export function ExploratorySectors() {
  return (
    <section id="exploratory-sectors" className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Exploratory Use Cases (Not Validated)
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Home-services &amp; supplier workflows we are open to exploring.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Real estate remains our primary focus. Most home-services operators and suppliers already run capable scheduling, estimating, or field-service software — the ideas below are hypotheses to test alongside existing tools, not proven outcomes, live deployments, or customer results.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hypotheses.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 65} className="flex">
              <SpecularCard className="w-full p-6">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                      <item.icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                      Hypothesis Only
                    </span>
                    <span className="size-1.5 rounded-full bg-primary/40" aria-hidden="true" />
                  </div>
                </div>
              </SpecularCard>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <div className="mt-8 rounded-xl border border-border/70 bg-card/50 p-5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
            <strong className="font-medium text-foreground">Scope note:</strong> Real-estate commission math shown in the estimator above does not apply to home-services or supplier margins. Any non-real-estate pilot would require separate discovery, integration checks, and unit-economics assumptions.
          </div>
        </Reveal>
      </div>
    </section>
  )
}
