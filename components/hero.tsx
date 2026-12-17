"use client"

import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { TextDecode } from "@/components/ui/text-decode"
import { ArrowRight, ChevronDown } from "lucide-react"

const INTEGRATIONS = [
  "Salesforce",
  "Follow Up Boss",
  "KvCORE",
  "Buildium",
  "AppFolio",
  "HubSpot",
]

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/70">
      {/* Subtle warm champagne architectural spotlight - restrained and editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% -12%, color-mix(in oklch, var(--primary) 11%, transparent), transparent 78%)",
        }}
      />

      {/* Radially masked architectural grid so lines dissolve cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 82%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 md:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Refined Status Pill */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/80 px-4 py-1.5 text-xs text-muted-foreground shadow-xs surface-specular backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" />
            <TextDecode
              text="Enterprise Real Estate Infrastructure"
              className="font-medium tracking-wide"
            />
          </div>

          {/* Heading */}
          <h1 className="font-heading text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-6xl md:text-7xl text-foreground">
            Your AI assistant that captures every lead and fills your calendar.
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            Stop losing qualified buyers and listings to unanswered calls. We deploy bespoke AI systems that handle inquiries 24/7, qualify prospect criteria, schedule showings directly into your CRM, and conduct automated follow-ups.
          </p>

          {/* Dual Magnetic CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Magnetic strength={7} innerStrength={3.5}>
              <Button
                onClick={scrollToContact}
                size="lg"
                className="btn-sheen group h-12 rounded-full px-8 text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <span data-magnetic-inner className="inline-flex items-center gap-2">
                  Book Discovery Call
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Button>
            </Magnetic>

            <Magnetic strength={4} innerStrength={2}>
              <Button
                onClick={scrollToServices}
                variant="outline"
                size="lg"
                className="group h-12 rounded-full px-7 text-sm font-medium tracking-wide border-border/80 bg-card/50 surface-specular hover:bg-card cursor-pointer"
              >
                <span data-magnetic-inner className="inline-flex items-center gap-2">
                  Explore Systems
                  <ChevronDown className="size-4 opacity-70 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </Button>
            </Magnetic>
          </div>

          <p className="mt-5 text-xs text-muted-foreground/80 tracking-wide">
            15-minute briefing • Custom operational blueprint prepared for your team
          </p>

          {/* Integration Bar */}
          <div className="mt-20 border-t border-border/60 pt-10">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/60">
              Native synchronization with your existing stack
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs">
              {INTEGRATIONS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-border/70 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground/90 surface-specular transition-all duration-200 hover:border-primary/40 hover:text-foreground cursor-default"
                >
                  {tool}
                </span>
              ))}
              <span className="rounded-md border border-border/40 bg-card/30 px-3.5 py-1.5 text-xs font-normal text-muted-foreground/55">
                + Custom MLS &amp; CRMs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
