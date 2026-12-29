"use client"

import * as React from "react"
import { ArrowRight, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Odometer } from "@/components/ui/odometer"
import { Reveal } from "@/components/ui/reveal"
import { useToast } from "@/components/ui/toast-stack"
import { INDUSTRIES, INDUSTRY_MAP, type IndustrySlug } from "@/lib/content"
import {
  calculateOpportunity,
  SCENARIOS,
  type EstimatorInputs,
  type ScenarioId,
} from "@/lib/estimator"
import { cn } from "@/lib/utils"

const SCENARIO_ORDER: ScenarioId[] = ["conservative", "moderate", "optimistic"]

export function RoiEstimator({ initialIndustry = "real-estate" }: { initialIndustry?: IndustrySlug }) {
  const { pushToast } = useToast()
  const [selectedIndustry, setSelectedIndustry] = React.useState<IndustrySlug>(initialIndustry)
  const [scenario, setScenario] = React.useState<ScenarioId>("conservative")
  const [inputs, setInputs] = React.useState<EstimatorInputs>(
    () => ({ ...INDUSTRY_MAP[initialIndustry].estimatorDefaults })
  )

  const handleIndustryChange = (slug: IndustrySlug) => {
    setSelectedIndustry(slug)
    setInputs({ ...INDUSTRY_MAP[slug].estimatorDefaults })
  }

  const updateInput = <K extends keyof EstimatorInputs>(key: K, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }))
  }

  const current = calculateOpportunity(inputs, scenario)
  const conservative = calculateOpportunity(inputs, "conservative")
  const moderate = calculateOpportunity(inputs, "moderate")
  const optimistic = calculateOpportunity(inputs, "optimistic")
  const activeScenario = SCENARIOS[scenario]
  const industry = INDUSTRY_MAP[selectedIndustry]

  const applyToBriefing = () => {
    const summary = [
      `Industry: ${industry.name}`,
      `Scenario: ${activeScenario.label}`,
      `Inquiries: ${inputs.monthlyInquiries}/mo (${inputs.unansweredPct}% unanswered, ${inputs.recoveryPct}% recovery, ${inputs.conversionPct}% conversion, $${inputs.avgCustomerValue.toLocaleString()} avg revenue)`,
      `Admin: ${inputs.adminHoursPerMonth} hrs/mo at $${inputs.hourlyLaborCost}/hr`,
    ].join(" | ")

    window.dispatchEvent(new CustomEvent("zoltflow:prefill-context", { detail: summary }))
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
    pushToast({
      title: "Estimate added to your request",
      description: `${industry.shortName} (${activeScenario.label}) assumptions copied to the form.`,
      tone: "info",
    })
  }

  return (
    <section id="estimator" className="cv-section border-b border-border/70 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
              <Calculator className="size-3.5" aria-hidden="true" />
              <span>Business Value Estimator</span>
            </div>
            <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
              Model revenue opportunity and admin savings separately.
            </h2>
            <p className="mt-3 text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
              Choose an industry preset or enter your own conservative numbers. Outputs are illustrative planning estimates, not guaranteed revenue or profit.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <SpecularCard featured className="p-5 sm:p-8 lg:p-10">
            {/* Industry Preset Selector */}
            <div className="mb-8 border-b border-border/60 pb-6">
              <p className="mb-2.5 text-xs font-medium text-muted-foreground">
                Load conservative preset by industry
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0" role="group" aria-label="Industry estimator presets">
                {INDUSTRIES.map((item) => {
                  const active = item.slug === selectedIndustry
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleIndustryChange(item.slug)}
                      className={cn(
                        "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/80 bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      {item.shortName}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Sliders */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <h3 className="mb-4 font-heading text-sm font-semibold text-foreground">
                    Inquiry Opportunity Inputs
                  </h3>
                  <div className="space-y-5">
                    <SliderField
                      id="est-inquiries"
                      label="Monthly inbound inquiries"
                      display={`${inputs.monthlyInquiries}`}
                      min={10}
                      max={400}
                      step={5}
                      value={inputs.monthlyInquiries}
                      onChange={(v) => updateInput("monthlyInquiries", v)}
                    />
                    <SliderField
                      id="est-unanswered"
                      label="Unanswered or slow-reply share"
                      display={`${inputs.unansweredPct}%`}
                      min={5}
                      max={60}
                      step={5}
                      value={inputs.unansweredPct}
                      onChange={(v) => updateInput("unansweredPct", v)}
                    />
                    <SliderField
                      id="est-recovery"
                      label="Estimated inquiry recovery rate"
                      display={`${inputs.recoveryPct}%`}
                      min={10}
                      max={80}
                      step={5}
                      value={inputs.recoveryPct}
                      onChange={(v) => updateInput("recoveryPct", v)}
                    />
                    <SliderField
                      id="est-conversion"
                      label="Estimated conversion rate (recovered to customer)"
                      display={`${inputs.conversionPct}%`}
                      min={1}
                      max={20}
                      step={0.5}
                      value={inputs.conversionPct}
                      onChange={(v) => updateInput("conversionPct", v)}
                    />
                    <SliderField
                      id="est-value"
                      label="Average revenue per converted customer"
                      display={`$${inputs.avgCustomerValue.toLocaleString()}`}
                      min={1000}
                      max={30000}
                      step={500}
                      value={inputs.avgCustomerValue}
                      onChange={(v) => updateInput("avgCustomerValue", v)}
                    />
                  </div>
                </div>

                <div className="border-t border-border/60 pt-6">
                  <h3 className="mb-4 font-heading text-sm font-semibold text-foreground">
                    Administrative Workload Inputs
                  </h3>
                  <div className="space-y-5">
                    <SliderField
                      id="est-admin-hours"
                      label="Repetitive admin hours spent monthly"
                      display={`${inputs.adminHoursPerMonth} hrs`}
                      min={5}
                      max={200}
                      step={5}
                      value={inputs.adminHoursPerMonth}
                      onChange={(v) => updateInput("adminHoursPerMonth", v)}
                    />
                    <SliderField
                      id="est-hourly-cost"
                      label="Estimated hourly labor cost"
                      display={`$${inputs.hourlyLaborCost}/hr`}
                      min={20}
                      max={150}
                      step={5}
                      value={inputs.hourlyLaborCost}
                      onChange={(v) => updateInput("hourlyLaborCost", v)}
                    />
                  </div>
                </div>
              </div>

              {/* Output Panel */}
              <div className="flex flex-col gap-5 rounded-xl border border-border/80 bg-background/70 p-6 surface-specular lg:col-span-5">
                {/* Scenario Toggle */}
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Scenario View
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 rounded-full border border-border/80 bg-card/70 p-1" role="group" aria-label="Estimate scenario">
                    {SCENARIO_ORDER.map((id) => {
                      const active = id === scenario
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setScenario(id)}
                          className={cn(
                            "cursor-pointer rounded-full py-1.5 text-xs font-medium transition-colors",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {SCENARIOS[id].label}
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                    {activeScenario.description}
                  </p>
                </div>

                {/* Output 1: Revenue Opportunity */}
                <div className="rounded-lg border border-primary/30 bg-primary/[0.06] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Modeled Annual Revenue Opportunity
                  </p>
                  <div className="mt-1 font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                    <Odometer
                      prefix="$"
                      value={Math.round(current.annualRevenueOpportunity / 1000)}
                      suffix="k"
                      triggerKey={`${selectedIndustry}-${scenario}-${current.annualRevenueOpportunity}`}
                    />
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
                    Exact: ${current.annualRevenueOpportunity.toLocaleString()} / yr ({current.convertedPerMonth.toFixed(2)} est. customers/mo)
                  </p>
                </div>

                {/* Output 2: Admin Cost Savings */}
                <div className="rounded-lg border border-border/75 bg-card/70 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Potential Annual Admin Cost Savings
                  </p>
                  <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                    <Odometer
                      prefix="$"
                      value={Math.round(current.annualAdminCostSavings / 1000)}
                      suffix="k"
                      triggerKey={`${selectedIndustry}-${scenario}-${current.annualAdminCostSavings}`}
                    />
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
                    Exact: ${current.annualAdminCostSavings.toLocaleString()} / yr ({current.annualAdminHoursSaved} hrs/yr saved)
                  </p>
                </div>

                {/* Scenario Comparison Table */}
                <div className="rounded-lg border border-border/70 bg-card/50 p-3.5 text-xs">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Scenario Comparison (Rev. Opp. / Admin Savings)
                  </p>
                  <dl className="space-y-1.5 tabular-nums">
                    {[
                      { id: "conservative" as const, data: conservative },
                      { id: "moderate" as const, data: moderate },
                      { id: "optimistic" as const, data: optimistic },
                    ].map(({ id, data }) => (
                      <div key={id} className="flex items-center justify-between gap-2">
                        <dt className={cn(id === scenario ? "font-semibold text-foreground" : "text-muted-foreground")}>
                          {SCENARIOS[id].label}
                        </dt>
                        <dd className={cn("font-mono", id === scenario ? "font-semibold text-primary" : "text-muted-foreground")}>
                          ${data.annualRevenueOpportunity.toLocaleString()} / ${data.annualAdminCostSavings.toLocaleString()}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Exposed Formulas */}
                <details className="rounded-lg border border-border/60 bg-card/40 px-3.5 py-2.5 text-[11px] text-muted-foreground">
                  <summary className="cursor-pointer font-medium text-foreground">
                    View formulas and assumptions
                  </summary>
                  <div className="mt-2 space-y-1.5 leading-relaxed">
                    <p>
                      <strong>Revenue opportunity:</strong> (inquiries × unanswered % × effective recovery % × effective conversion %) × avg revenue × 12.
                    </p>
                    <p>
                      <strong>Admin savings:</strong> monthly admin hours × scenario reduction % × hourly labor cost × 12.
                    </p>
                    <p>
                      These figures exclude software fees, implementation cost, margins, and taxes. They are planning illustrations, not guaranteed outcomes.
                    </p>
                  </div>
                </details>

                <Magnetic strength={5} innerStrength={2.5} className="w-full">
                  <Button
                    type="button"
                    onClick={applyToBriefing}
                    className="btn-sheen group h-11 w-full rounded-full text-xs font-medium tracking-wide cursor-pointer"
                  >
                    <span data-magnetic-inner className="inline-flex items-center gap-2">
                      Add Estimate to Request
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Button>
                </Magnetic>
              </div>
            </div>
          </SpecularCard>
        </Reveal>
      </div>
    </section>
  )
}

function SliderField({
  id,
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string
  label: string
  display: string
  min: number
  max: number
  step: number
  value: number
  onChange: (val: number) => void
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
        <label htmlFor={id} className="font-medium text-foreground">
          {label}
        </label>
        <span className="shrink-0 font-mono font-semibold text-primary tabular-nums">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      />
    </div>
  )
}
