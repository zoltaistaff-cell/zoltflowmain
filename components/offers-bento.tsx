import { ArrowRight, CalendarCheck, PhoneCall, PlugZap, Repeat2, UserCheck, Workflow } from "lucide-react"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { CORE_SOLUTIONS } from "@/lib/content"

const ICONS = [PhoneCall, UserCheck, Repeat2, CalendarCheck, PlugZap, Workflow]

export function OffersBento() {
  return (
    <section id="solutions" className="scroll-mt-20 cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <h2 className="mb-8 font-heading text-fluid-h2 font-semibold text-foreground">
            What we automate
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SOLUTIONS.map((solution, index) => {
            const Icon = ICONS[index] ?? Workflow
            return (
              <Reveal key={solution.id} delayMs={index * 35} className="flex">
                <SpecularCard className="w-full p-6">
                  <Icon className="mb-4 size-5 text-primary" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {solution.summary}
                  </p>
                </SpecularCard>
              </Reveal>
            )
          })}
        </div>

        <a
          href="#process"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          See how we set it up
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
