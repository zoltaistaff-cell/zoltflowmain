"use client"

import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { INDUSTRIES, PRIMARY_CTA_LABEL } from "@/lib/content"
import { ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToSolutions = () => {
    document.querySelector("#solutions")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/70">
      {/* Restrained architectural champagne light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% -12%, color-mix(in srgb, var(--primary) 12%, transparent), transparent 78%)",
        }}
      />

      {/* Subtle radially masked grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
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

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-fluid-hero text-balance font-semibold text-foreground">
            Intelligent automation for high-value businesses.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            We build AI systems that respond to inquiries, qualify opportunities, automate follow-ups and reduce administrative work, giving your team more time to focus on revenue-generating activities.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Magnetic strength={6} innerStrength={3}>
              <Button
                onClick={scrollToContact}
                size="lg"
                className="btn-sheen group h-12 rounded-full px-8 text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <span data-magnetic-inner className="inline-flex items-center gap-2">
                  {PRIMARY_CTA_LABEL}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Button>
            </Magnetic>

            <Magnetic strength={4} innerStrength={2}>
              <Button
                onClick={scrollToSolutions}
                variant="outline"
                size="lg"
                className="group h-12 rounded-full px-7 text-sm font-medium tracking-wide border-border/80 bg-card/55 surface-specular hover:bg-card cursor-pointer"
              >
                <span data-magnetic-inner className="inline-flex items-center gap-2">
                  Explore Our Solutions
                  <ChevronDown className="size-4 opacity-70 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                </span>
              </Button>
            </Magnetic>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            Workflow automation only. No financial, investment, lending, or regulated professional advice.
          </p>

          <div className="mt-16 border-t border-border/60 pt-8">
            <p className="mb-4 text-xs font-medium tracking-wide text-muted-foreground">
              Built for target teams with high customer value and complex intake
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {INDUSTRIES.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="rounded-full border border-border/75 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-foreground/85 surface-specular transition-colors hover:border-primary/45 hover:text-foreground"
                >
                  {industry.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
