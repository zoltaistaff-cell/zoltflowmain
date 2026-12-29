import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { PROCESS_STEPS } from "@/lib/content"
import { Compass, ShieldCheck, Wrench, SlidersHorizontal } from "lucide-react"

const STEP_ICONS = [Compass, ShieldCheck, Wrench, SlidersHorizontal]

export function HowItWorks() {
  return (
    <section id="process" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
              How we build and roll out your automation.
            </h2>
            <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Every project follows four clear stages so workflows fit your existing software, brand tone, and human oversight rules before reaching customers.
            </p>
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
                        <span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                          {item.step}
                        </span>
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

        <Reveal delayMs={110}>
          <div className="relative mt-10 overflow-hidden rounded-xl border border-border/80 bg-card/75 p-6 sm:p-7 surface-specular">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
            <div className="grid gap-4 md:grid-cols-12 md:items-center">
              <div className="md:col-span-9">
                <h3 className="font-heading text-base font-semibold text-foreground">
                  Human oversight stays in place
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  AI systems can misread context or miss edge cases. Regulated advice, pricing exceptions, legal disclosures, underwriting, lending decisions, and sensitive client situations always route to qualified staff.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary">
                  Clear escalation rules
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
