import { PhoneCall, Cpu, UserCheck, CalendarDays, BellRing, Trophy } from "lucide-react"

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Prospect reaches out via any channel",
    description: "Whether from Zillow, a yard sign, Google Ads, or a direct office call, any time of day or night.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI answers within seconds",
    description: "Engages in an intelligent, natural conversation tailored to your brand voice. No robotic IVRs or generic answering services.",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Prospect is qualified automatically",
    description: "Captures purchase timeframe, pre-approval status, budget brackets, and neighborhood criteria with zero manual data entry.",
  },
  {
    icon: CalendarDays,
    step: "04",
    title: "Showing booked directly into agent schedule",
    description: "Checks team availability in real time, locks the appointment, and logs complete conversational context into your CRM.",
  },
  {
    icon: BellRing,
    step: "05",
    title: "Intelligent reminders & confirmation loop",
    description: "Automated SMS with directions, property packets, and easy rescheduling minimizes wasted agent drive time.",
  },
  {
    icon: Trophy,
    step: "06",
    title: "Agent attends showing & closes transaction",
    description: "Your agents show up to high-intent, fully prepared buyers and sellers instead of chasing dead leads.",
  },
]

export function HowItWorks() {
  return (
    <section id="process" className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Execution Flow
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            From first inquiry to booked showing — zero manual friction.
          </h2>
          <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            A seamless orchestration designed to capture speed-to-lead advantage without overburdening your producing agents.
          </p>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="group relative flex flex-col justify-between rounded-xl border border-border/70 bg-card/50 p-6 sm:p-7 transition-all duration-300 hover:border-primary/40 hover:bg-card/80"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:border-primary/40">
                    <item.icon className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground/60">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
                  Automated Phase
                </span>
                <span className="size-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Control & Escalation Banner */}
        <div className="mt-12 rounded-xl border border-border/80 bg-card/40 p-6 sm:p-7 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Executive Human-in-the-Loop Protocol
              </p>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                When a high-value listing lead or complex negotiation is identified, the system immediately initiates a warm voice transfer or alerts your senior broker with a full dossier. You maintain absolute command.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Instant Escalation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
