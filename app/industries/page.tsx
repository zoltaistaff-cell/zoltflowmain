import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SpecularCard } from "@/components/ui/specular-card"
import { Button } from "@/components/ui/button"
import { INDUSTRIES, PRIMARY_CTA_LABEL, SITE_URL } from "@/lib/content"

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore workflow automation use cases for real estate, wealth management, mortgage, insurance, investment firms, luxury businesses, and high-ticket professional services.",
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: "Industries | ZoltFlow",
    description:
      "Workflow automation tailored to high-value businesses across real estate, advisory, lending, insurance, investment, luxury, and consulting.",
    url: `${SITE_URL}/industries`,
  },
}

export default function IndustriesIndexPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="max-w-3xl">
          <h1 className="font-heading text-fluid-hero font-semibold text-foreground">
            Industries we build for.
          </h1>
          <p className="mt-5 text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            Every target market below shares high customer lifetime value, costly missed inquiries, and substantial administrative workload. These represent industries ZoltFlow is built to serve, not past customer claims. Regulated decisions always remain with qualified staff.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <SpecularCard key={industry.slug} className="p-6 sm:p-7">
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                    {industry.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {industry.heroDescription}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border/60 pt-4 text-xs text-foreground/85">
                    {industry.workflows.slice(0, 3).map((wf) => (
                      <li key={wf.title} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{wf.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                  >
                    Explore workflows and demo
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </SpecularCard>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/30 bg-card/85 p-8 sm:flex-row sm:items-center surface-specular">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              Do you operate in another high-value market?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your inquiry volume and administrative bottlenecks and we will evaluate fit honestly.
            </p>
          </div>
          <Link href="/#contact">
            <Button size="lg" className="btn-sheen rounded-full px-7 cursor-pointer">
              {PRIMARY_CTA_LABEL}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
