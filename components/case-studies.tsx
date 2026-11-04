import { Card } from "@/components/ui/card"
import { Clock, TrendingUp, PhoneCall, CalendarCheck } from "lucide-react"

const metrics = [
  {
    icon: Clock,
    metric: "< 15s",
    label: "Speed to Lead",
    description: "Every inbound inquiry answered instantly, day or night. Never lose a high-intent buyer to a competitor.",
  },
  {
    icon: PhoneCall,
    metric: "100%",
    label: "Inbound Capture Rate",
    description: "Zero inquiries sent to voicemail. Weekend and late-night calls are converted into qualified appointments.",
  },
  {
    icon: CalendarCheck,
    metric: "3.2x",
    label: "Showing Velocity",
    description: "Prospects schedule walkthroughs directly during the initial interaction while purchase momentum is peak.",
  },
  {
    icon: TrendingUp,
    metric: "25+ hrs",
    label: "Monthly Agent Capacity Saved",
    description: "Eliminates administrative phone tag and basic qualification, freeing agents to negotiate and close.",
  },
]

export function CaseStudies() {
  return (
    <section id="results" className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item) => (
            <Card
              key={item.label}
              className="flex flex-col justify-between border-border/70 bg-card/50 p-6 sm:p-7 transition-all duration-300 hover:border-primary/40 hover:bg-card/80"
            >
              <div>
                <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </div>
                <div className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                  {item.metric}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.label}
                </p>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-border/40">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/60">
                  Target Baseline
                </span>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-primary/25 bg-primary/[0.04] p-6 sm:p-7 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span className="font-medium text-foreground">Founding Partner Implementation:</span> We are currently granting white-glove onboarding, customized CRM integrations, and priority system architecture to select brokerages this quarter.
          </p>
        </div>
      </div>
    </section>
  )
}
