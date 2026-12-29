import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { CORE_SOLUTIONS } from "@/lib/content"
import {
  PhoneCall,
  UserCheck,
  Repeat2,
  CalendarCheck,
  PlugZap,
  Workflow,
} from "lucide-react"

const ICONS = [PhoneCall, UserCheck, Repeat2, CalendarCheck, PlugZap, Workflow]

export function OffersBento() {
  return (
    <section id="solutions" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
              Six core solutions built around commercial outcomes.
            </h2>
            <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              We focus on practical workflows that answer inquiries faster, collect clean information, and hand qualified work to your team with less manual effort.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SOLUTIONS.map((solution, idx) => {
            const Icon = ICONS[idx] ?? Workflow
            return (
              <Reveal key={solution.id} delayMs={idx * 50} className="flex">
                <SpecularCard featured={solution.featured} className="w-full p-6 sm:p-7">
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-2">
                        <div className="inline-flex size-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary surface-specular">
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {solution.availability}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                        {solution.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {solution.summary}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-border/60 pt-4 text-xs text-foreground/90">
                      {solution.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpecularCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
