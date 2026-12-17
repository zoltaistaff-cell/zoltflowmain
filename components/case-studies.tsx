import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { Odometer } from "@/components/ui/odometer"
import { RoiEstimator } from "@/components/roi-estimator"
import { Clock, TrendingUp, PhoneCall, CalendarCheck } from "lucide-react"

const metrics = [
  {
    icon: Clock,
    prefix: "< ",
    value: 15,
    decimals: 0,
    suffix: "s",
    label: "Speed to Lead",
    description: "Every inbound inquiry answered instantly, day or night. Never lose a high-intent buyer to a competitor.",
  },
  {
    icon: PhoneCall,
    prefix: "",
    value: 100,
    decimals: 0,
    suffix: "%",
    label: "Inbound Capture Rate",
    description: "Zero inquiries sent to voicemail. Weekend and late-night calls are converted into qualified appointments.",
  },
  {
    icon: CalendarCheck,
    prefix: "",
    value: 3.2,
    decimals: 1,
    suffix: "x",
    label: "Showing Velocity",
    description: "Prospects schedule walkthroughs directly during the initial interaction while purchase momentum is peak.",
  },
  {
    icon: TrendingUp,
    prefix: "",
    value: 25,
    decimals: 0,
    suffix: "+ hrs",
    label: "Monthly Agent Capacity Saved",
    description: "Eliminates administrative phone tag and basic qualification, freeing agents to negotiate and close.",
  },
]

export function CaseStudies() {
  return (
    <section id="results" className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Target Performance
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Measurable operational leverage for your brokerage.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              We model these performance baselines specifically for your lead volume during your initial discovery audit.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item, idx) => (
            <Reveal key={item.label} delayMs={idx * 70} className="flex">
              <SpecularCard className="w-full p-6 sm:p-7">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                      <item.icon className="size-5" />
                    </div>
                    <div className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                      <Odometer
                        prefix={item.prefix}
                        value={item.value}
                        decimals={item.decimals}
                        suffix={item.suffix}
                      />
                    </div>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/65">
                      Target Baseline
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
              <span className="font-medium text-foreground">Founding Partner Implementation:</span> We are currently granting white-glove onboarding, customized CRM integrations, and priority system architecture to select brokerages this quarter.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
