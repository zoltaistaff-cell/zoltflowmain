"use client"

import Link from "next/link"
import { ArrowRight, PlayCircle } from "lucide-react"
import { SpecularCard } from "@/components/ui/specular-card"
import { Reveal } from "@/components/ui/reveal"
import { INDUSTRIES, type IndustrySlug } from "@/lib/content"

export function IndustriesSection() {
  const previewIndustry = (slug: IndustrySlug) => {
    window.dispatchEvent(new CustomEvent("zoltflow:select-studio-industry", { detail: slug }))
    document.querySelector("#automation-studio")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="industries" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
                Target industries with high customer lifetime value.
              </h2>
              <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
                These are the markets ZoltFlow builds for. Each industry page covers relevant workflows, boundaries, and interactive examples. Regulated decisions always remain with qualified humans.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
            >
              View all industries
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => (
            <Reveal
              key={industry.slug}
              delayMs={idx * 45}
              className={idx === 0 ? "flex sm:col-span-2 lg:col-span-1" : "flex"}
            >
              <SpecularCard className="w-full p-6">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {industry.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 text-xs">
                    <button
                      type="button"
                      onClick={() => previewIndustry(industry.slug)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <PlayCircle className="size-3.5 text-primary" aria-hidden="true" />
                      Preview workflow
                    </button>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-4"
                    >
                      Details
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </SpecularCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
