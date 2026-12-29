import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { Layers, ShieldAlert, Users } from "lucide-react"

export function FounderSection() {
  return (
    <section id="about" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
                Built to support skilled teams, not replace them.
              </h2>
              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                <p>
                  ZoltFlow is an AI automation agency founded by David Zolt. We work with businesses where each missed inquiry is expensive and senior staff spend too much time on repetitive intake, follow-up, and scheduling.
                </p>
                <p>
                  We design practical workflows around the tools your team already uses, test them carefully before launch, and document clear boundaries between automation and human judgment.
                </p>
                <p>
                  We do not publish fabricated testimonials, unverified ROI claims, or borrowed credentials. Every project starts by reviewing your real inquiry flow and agreeing on measurable operational goals.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border/60 pt-6">
                <div>
                  <p className="font-heading text-base font-semibold text-foreground">
                    David Zolt
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Founder, ZoltFlow
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-5">
              {[
                {
                  icon: Layers,
                  title: "Practical systems",
                  body: "Focused workflows built for inquiry handling, qualification, follow-up, scheduling, and CRM sync.",
                },
                {
                  icon: Users,
                  title: "Human control",
                  body: "Your licensed advisors, brokers, and partners keep ownership of client relationships and decisions.",
                },
                {
                  icon: ShieldAlert,
                  title: "Non-advisory scope",
                  body: "ZoltFlow provides software workflow automation only. We do not offer financial, investment, lending, insurance, or legal advice.",
                },
              ].map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <SpecularCard className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary surface-specular">
                        <item.icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </SpecularCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
