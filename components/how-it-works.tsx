import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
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
        <Reveal>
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
        </Reveal>

        {/* Steps Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 60} className="flex">
              <SpecularCard className="w-full p-6 sm:p-7">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular transition-colors group-hover/spec:border-primary/40">
                        <item.icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground/65 tabular-nums">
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

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
                      Automated Phase
                    </span>
                    <span className="size-1.5 rounded-full bg-primary/50 transition-colors group-hover/spec:bg-primary" />
                  </div>
                </div>
              </SpecularCard>
            </Reveal>
          ))}
        </div>

        {/* Control & Escalation Banner */}
        <Reveal delayMs={120}>
          <div className="relative mt-12 overflow-hidden rounded-xl border border-border/80 bg-card/75 p-6 sm:p-7 surface-specular backdrop-blur-sm">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Executive Human-in-the-Loop Protocol
                </p>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  When a high-value listing lead or complex negotiation is identified, the system immediately initiates a warm voice transfer or alerts your senior broker with a full dossier. You maintain absolute command.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary">
                  Instant Escalation
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
