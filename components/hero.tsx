"use client"

import { Button, buttonVariants } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { PRIMARY_CTA_LABEL } from "@/lib/content"
import { ArrowRight, PlayCircle } from "lucide-react"

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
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
            Less admin for businesses in the wealth market
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            ZoltFlow helps businesses in investing, lending, insurance, property, and related services handle inquiries, schedule meetings, and follow up.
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

            <a
              href="#workflow-demo"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-12 rounded-full px-7",
              })}
            >
              <PlayCircle className="size-4" aria-hidden="true" />
              Try the interactive demo
            </a>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            Your team stays in charge of client advice and regulated decisions.
          </p>
        </div>
      </div>
    </section>
  )
}
