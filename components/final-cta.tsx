"use client"

import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { Reveal } from "@/components/ui/reveal"
import { ArrowRight } from "lucide-react"

export function FinalCta() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-primary/35 bg-card/90 p-8 text-center shadow-[0_24px_60px_-28px_oklch(0_0_0/0.65)] surface-specular sm:p-14 md:p-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-px champagne-hairline" />

            {/* Subtle restrained champagne architectural top light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 65% 50% at 50% 0%, color-mix(in oklch, var(--primary) 10%, transparent), transparent 72%)",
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
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Magnetic strength={7} innerStrength={3.5}>
                  <Button
                    onClick={scrollToContact}
                    size="lg"
                    className="btn-sheen group h-12 rounded-full px-8 text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
                  >
                    <span data-magnetic-inner className="inline-flex items-center gap-2">
                      Schedule Your Discovery Call
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Button>
                </Magnetic>
              </div>
              <p className="mt-4 text-xs text-muted-foreground/70">
                No pressure • Confidential assessment • Tailored blueprint
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
