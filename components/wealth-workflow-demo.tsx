"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { ArrowRight, PlayCircle } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"

const AutomationStudio = dynamic(
  () => import("@/components/automation-studio").then((module) => module.AutomationStudio),
  { loading: () => <p role="status" className="p-5 text-sm text-muted-foreground">Loading the demo…</p> },
)

export function WealthWorkflowDemo() {
  const [hasOpened, setHasOpened] = useState(false)

  return (
    <section id="workflow-demo" aria-labelledby="workflow-demo-title" className="scroll-mt-20 border-b border-border/70 bg-card/35">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="overflow-hidden rounded-2xl border border-primary/25 bg-background">
          <div className="grid gap-5 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 id="workflow-demo-title" className="font-heading text-fluid-h2 font-semibold text-foreground">
                See how it could work for your firm
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Try a sample inquiry and see how ZoltFlow handles follow-up, scheduling, and the handoff to your team.
              </p>
            </div>
            <a href="#contact" className={buttonVariants({ variant: "outline", size: "lg", className: "w-fit rounded-full" })}>
              Talk through your workflow
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <Accordion
            className="border-t border-border/70"
            onValueChange={(value) => {
              if (value.includes("studio")) setHasOpened(true)
            }}
          >
            <AccordionItem value="studio">
              <AccordionTrigger className="bg-primary/5 px-6 py-4 sm:px-9">
                <span className="inline-flex items-center gap-2.5">
                  <PlayCircle className="size-5 text-primary" aria-hidden="true" />
                  Interactive workflow demo
                </span>
              </AccordionTrigger>
              <AccordionContent keepMounted className="pb-0">
                {hasOpened && (
                  <AutomationStudio initialIndustry="wealth-market" hideIndustrySelector showEcosystemCarousel={false} embedded />
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
