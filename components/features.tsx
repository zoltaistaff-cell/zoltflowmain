import { Gauge, Lock, Puzzle, Headphones } from "lucide-react"

const features = [
  {
    icon: Gauge,
    title: "Deployment in Days, Not Months",
    body: "Your autonomous pipeline goes live rapidly. We manage knowledge configuration, rigorous scenario testing, and agent orientation.",
  },
  {
    icon: Puzzle,
    title: "Native Synchronization with Your Stack",
    body: "Seamlessly connects with Follow Up Boss, Salesforce, KvCORE, Buildium, AppFolio, and major MLS feeds.",
  },
  {
    icon: Headphones,
    title: "One-Session Team Orientation",
    body: "We walk your producing agents through the system, demonstrating inquiry triage and VIP escalation protocols. Zero technical friction.",
  },
  {
    icon: Lock,
    title: "Enterprise Security & Privacy",
    body: "Constructed with privacy-first standards. End-to-end encryption in transit, discrete access tokens, and zero data harvesting.",
  },
]

export function Features() {
  return (
    <section className="border-b border-border/70 bg-background/50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Deployment Standard
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            We engineer the infrastructure. Your agents close deals.
          </h2>
          <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            No technical overhead for your staff. We configure the entire operational pipeline from scratch.
          </p>
        </div>

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                <f.icon className="size-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
