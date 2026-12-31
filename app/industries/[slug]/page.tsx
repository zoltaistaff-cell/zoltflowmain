import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AutomationStudio } from "@/components/automation-studio"
import { RoiEstimator } from "@/components/roi-estimator"
import { ContactForm } from "@/components/contact-form"
import { SpecularCard } from "@/components/ui/specular-card"
import { Button } from "@/components/ui/button"
import {
  INDUSTRIES,
  INDUSTRY_MAP,
  isValidIndustrySlug,
  PRIMARY_CTA_LABEL,
  SITE_URL,
} from "@/lib/content"

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (!isValidIndustrySlug(slug)) return {}
  const industry = INDUSTRY_MAP[slug]
  const canonical = `${SITE_URL}/industries/${industry.slug}`

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: `${industry.metaTitle} | ZoltFlow`,
      description: industry.metaDescription,
      url: canonical,
    },
  }
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!isValidIndustrySlug(slug)) notFound()

  const industry = INDUSTRY_MAP[slug]

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Workflow Automation for ${industry.name}`,
    description: industry.heroDescription,
    serviceType: "Business Workflow Automation",
    provider: {
      "@type": "Organization",
      name: "ZoltFlow",
      url: SITE_URL,
    },
    areaServed: "Global",
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="border-b border-border/70 bg-background">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <Link
              href="/industries"
              className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All industries
            </Link>

            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-heading text-fluid-hero font-semibold text-foreground">
                  {industry.name}
                </h1>
                <p className="mt-5 max-w-2xl text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
                  {industry.heroDescription}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#contact">
                    <Button size="lg" className="btn-sheen rounded-full px-7 cursor-pointer">
                      {PRIMARY_CTA_LABEL}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </a>
                  <a href="#workflow-tools">
                    <Button variant="outline" size="lg" className="rounded-full px-6 cursor-pointer">
                      Explore the tools
                    </Button>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-border/80 bg-card/75 p-5 surface-specular lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Tools we can review with you
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industry.crmExamples.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-border/70 bg-background/70 px-2.5 py-1 text-xs font-medium text-foreground/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Workflows */}
        <section className="border-b border-border/70 bg-background">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
                  Where we can help
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {industry.overview}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-foreground/90">
                  {industry.commonProblems.map((problem) => (
                    <li key={problem} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-xl border border-primary/30 bg-primary/[0.06] p-4 text-xs leading-relaxed text-foreground">
                  <p className="flex items-start gap-2.5">
                    <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Your team stays in charge:</strong>{" "}
                      {industry.humanBoundary}
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {industry.workflows.map((wf) => (
                  <SpecularCard key={wf.title} className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {wf.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {wf.description}
                    </p>
                  </SpecularCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {industry.slug === "wealth-market" && (
          <section id="workflow-example" className="scroll-mt-24 border-b border-border/70">
            <div className="mx-auto max-w-6xl px-6 py-12">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Example: a new client inquiry
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                A prospective client asks about financing a property. ZoltFlow collects their contact details,
                offers available meeting times, and sends a short summary to the right person. A specialist
                takes the meeting and answers questions about the client’s options.
              </p>
            </div>
          </section>
        )}

        <section id="workflow-tools" className="scroll-mt-24 border-b border-border/70">
          <div className="mx-auto max-w-6xl space-y-4 px-6 py-12">
            <h2 className="font-heading text-xl font-semibold text-foreground">Try the tools</h2>
            <details className="rounded-xl border border-border/70">
              <summary className="cursor-pointer px-5 py-4 font-medium">Open the workflow demo</summary>
              <AutomationStudio
                initialIndustry={industry.slug}
                hideIndustrySelector
                showEcosystemCarousel={false}
              />
            </details>
            <details className="rounded-xl border border-border/70">
              <summary className="cursor-pointer px-5 py-4 font-medium">Open the savings estimator</summary>
              <RoiEstimator initialIndustry={industry.slug} />
            </details>
          </div>
        </section>

        <ContactForm />
      </main>

      <SiteFooter />
    </div>
  )
}
