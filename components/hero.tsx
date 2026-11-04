"use client"

import { Button } from "@/components/ui/button"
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
      {/* Subtle warm champagne ambient mesh - restrained and luxury */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -10%, oklch(0.76 0.065 72 / 0.06), transparent 80%)",
        }}
      />
      
      {/* Minimal subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 md:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Refined Status Pill */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3.5 py-1 text-xs text-muted-foreground shadow-xs backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="font-medium tracking-wide">Enterprise Real Estate Infrastructure</span>
          </div>

          {/* Heading */}
          <h1 className="font-heading text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl text-foreground">
            Your AI assistant that captures every lead and fills your calendar.
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            Stop losing qualified buyers and listings to unanswered calls. We deploy bespoke AI systems that handle inquiries 24/7, qualify prospect criteria, schedule showings directly into your CRM, and conduct automated follow-ups.
          </p>

          {/* Dual CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="group h-12 rounded-full px-8 text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
            >
              Book Discovery Call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>

            <Button
              onClick={scrollToServices}
              variant="outline"
              size="lg"
              className="h-12 rounded-full px-7 text-sm font-medium tracking-wide border-border/80 hover:bg-card/80 cursor-pointer"
            >
              Explore Systems
              <ChevronDown className="size-4 opacity-70" />
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground/80 tracking-wide">
            15-minute briefing • Custom operational blueprint prepared for your team
          </p>

          {/* Integration Bar */}
          <div className="mt-20 border-t border-border/60 pt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/60 mb-5">
              Native synchronization with your existing stack
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs">
              {INTEGRATIONS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-border/60 bg-card/40 px-3 py-1.5 text-xs font-medium text-muted-foreground/90 transition-colors duration-200 hover:border-primary/40 hover:text-foreground cursor-default"
                >
                  {tool}
                </span>
              ))}
              <span className="rounded-md border border-border/40 bg-card/20 px-3 py-1.5 text-xs font-normal text-muted-foreground/50">
                + Custom MLS &amp; CRMs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
