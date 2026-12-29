import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { BUSINESS_PROBLEMS } from "@/lib/content"

export function BusinessProblems() {
  return (
    <section id="problems" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
                High-value opportunities stall inside manual workflows.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                Across real estate, advisory, lending, insurance, investment, luxury, and partner-led firms, missed inquiries and repetitive intake carry a steep cost.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_PROBLEMS.map((item, idx) => (
            <Reveal key={item.number} delayMs={idx * 55} className="flex">
              <SpecularCard className="w-full p-6">
                <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </SpecularCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
