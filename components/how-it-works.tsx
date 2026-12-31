import { buttonVariants } from "@/components/ui/button"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { PROCESS_STEPS } from "@/lib/content"
import { ArrowRight, Compass, ShieldCheck, Wrench, SlidersHorizontal } from "lucide-react"

const STEP_ICONS = [Compass, ShieldCheck, Wrench, SlidersHorizontal]

export function HowItWorks() {
  return (
    <section id="process" className="scroll-mt-20 cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
              How it works
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Compass
            return (
              <Reveal key={item.step} delayMs={idx * 55} className="flex">
                <SpecularCard className="w-full p-6">
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </SpecularCard>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-sm text-muted-foreground">Start with one task that takes up your team’s time.</p>
          <a href="#contact" className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full" })}>
            Discuss your first workflow
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
