import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { PhoneCall, Cpu, UserCheck, CalendarDays, BellRing, Trophy } from "lucide-react"

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Prospect submits an inquiry",
    description: "Designed for portal leads, website forms, SMS, or overflow calls across buyer, leasing, and showing requests — depending on configured channels.",
    phase: "Intake (Intended)",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Prompt acknowledgment & triage",
    description: "Aims to acknowledge new inquiries quickly with concise, team-approved prompts instead of sending prospects straight to voicemail.",
    phase: "Automated Response",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Structured qualification",
    description: "Collects timeframe, budget bracket, financing or pre-approval status, and property criteria to reduce manual intake back-and-forth.",
    phase: "Qualification",
  },
  {
    icon: CalendarDays,
    step: "04",
    title: "Showing handoff or CRM logging",
    description: "Offers available showing windows or logs a structured summary into your CRM where your platform API and permissions allow.",
    phase: "Handoff / Sync",
  },
  {
    icon: BellRing,
    step: "05",
    title: "Reminders & follow-up cadence",
    description: "Configured confirmations, rescheduling links, and follow-up nudges aim to reduce missed appointments and keep open inquiries active.",
    phase: "Follow-Up",
  },
  {
    icon: Trophy,
    step: "06",
    title: "Licensed agent takes over",
    description: "Your team handles tours, pricing advice, disclosures, fair-housing-sensitive questions, and negotiations with the conversation context attached.",
    phase: "Human Ownership",
  },
]

export function HowItWorks() {
  return (
    <section id="process" className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Proposed Workflow
            </p>
            <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
              Inquiry → qualification → human handoff and follow-up.
            </h2>
            <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Target architecture designed for real estate buyer, leasing, and showing teams. Each step is scoped to the channels, CRM access, and approval rules verified during onboarding.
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
                      {item.phase}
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
                  Human Escalation &amp; Known Limitations
                </p>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  Automation is meant to assist intake, not replace licensed judgment. When an inquiry involves complex negotiations, legal or disclosure questions, pricing exceptions, frustrated callers, or information outside approved listing data, the intended workflow hands off to a team member with the transcript summary. Exact escalation channels (SMS, email, or call routing) depend on your deployment setup.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary">
                  Human-in-the-Loop
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
