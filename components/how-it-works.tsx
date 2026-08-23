import { Phone, Bot, Calendar, MessageSquare, Users, CircleCheck as CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Phone,
    title: "Lead inquires about a property",
    description: "From Zillow, your website, a yard sign, or a direct call — any time of day.",
  },
  {
    icon: Bot,
    title: "AI responds within seconds",
    description: "A natural conversation, not a frustrating menu tree or generic autoresponder.",
  },
  {
    icon: Users,
    title: "Lead is qualified automatically",
    description: "Budget, timeline, preferences captured — no manual data entry needed.",
  },
  {
    icon: Calendar,
    title: "Showing scheduled directly",
    description: "Syncs to your calendar and CRM in real time. No double-booking.",
  },
  {
    icon: MessageSquare,
    title: "Confirmations & reminders sent",
    description: "Prospect gets SMS and email confirmation with property details.",
  },
  {
    icon: CheckCircle,
    title: "Your team closes the deal",
    description: "Or if they don't show, we follow up and reschedule automatically.",
  },
]

export function HowItWorks() {
  return (
    <section id="process" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">How it works</p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            From missed inquiry to booked showing, without lifting a finger.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Here&apos;s what happens when a prospect calls after hours or when your team is out showing properties.
          </p>
        </div>

        {/* Vertical Timeline container */}
        <div className="relative border-l border-border/80 ml-4 md:ml-6 space-y-8 py-2">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative pl-8 md:pl-12 group transition-all"
            >
              {/* Step indicator node centered on the timeline border */}
              <div className="absolute -left-[17px] md:-left-[21px] top-1.5 flex size-8 md:size-10 items-center justify-center rounded-full border border-border bg-background text-xs md:text-sm font-semibold text-muted-foreground group-hover:border-primary/60 group-hover:text-primary transition-all duration-300 ring-4 ring-background">
                {index + 1}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-border/40 bg-card/25 p-5 md:p-6 transition-all hover:border-primary/20 hover:bg-card/50">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold tracking-tight text-foreground text-base md:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-primary/20 bg-primary/[0.04] p-6 text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Complex or high-value lead?</span> Those get forwarded to your top agent immediately with full context. You always stay in control.
          </p>
        </div>
      </div>
    </section>
  )
}
