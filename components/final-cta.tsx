"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCta() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="border-b border-border/70 bg-background/50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-b from-card to-background p-8 sm:p-14 md:p-16 text-center shadow-lg">
          {/* Subtle ambient luxury light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.76 0.065 72 / 0.15), transparent 70%)",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Private Operational Briefing
            </span>
            <h2 className="mt-4 font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl text-foreground">
              Every missed inquiry is revenue gifted to a competing agent.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Discover how many qualified leads are currently slipping through your after-hours gaps. In 15 minutes, we will map your exact lost revenue and show you how ZoltFlow recovers it.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="group h-12 rounded-full px-8 text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                Schedule Your Discovery Call
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground/70">
              No pressure • Confidential assessment • Tailored blueprint
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
