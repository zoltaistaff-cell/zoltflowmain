"use client"

import * as React from "react"
import { ArrowRight, Calculator, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Odometer } from "@/components/ui/odometer"
import { useToast } from "@/components/ui/toast-stack"
import { cn } from "@/lib/utils"

interface ScenarioPreset {
  id: "conservative" | "base" | "optimistic"
  label: string
  capturePct: number
  closePct: number
}

const SCENARIO_PRESETS: ScenarioPreset[] = [
  { id: "conservative", label: "Conservative", capturePct: 60, closePct: 2 },
  { id: "base", label: "Base Model (4% / 100%)", capturePct: 100, closePct: 4 },
  { id: "optimistic", label: "Optimistic", capturePct: 100, closePct: 6 },
]

/**
 * Interactive real-estate commission estimator using explicit, adjustable
 * capture and close-rate assumptions (illustrative only, never guaranteed).
 */
export function RoiEstimator() {
  const { pushToast } = useToast()
  const [monthlyLeads, setMonthlyLeads] = React.useState(120)
  const [missedPct, setMissedPct] = React.useState(30)
  const [avgCommission, setAvgCommission] = React.useState(11000)
  const [capturePct, setCapturePct] = React.useState(100)
  const [closePct, setClosePct] = React.useState(4)

  const unansweredLeads = Math.round((monthlyLeads * missedPct) / 100)
  const computeScenario = (captureRate: number, closeRate: number) => {
    const captured = Math.round((unansweredLeads * captureRate) / 100)
    const tours = captured === 0 ? 0 : Math.max(1, Math.round(captured * 0.35))
    const annual = Math.round(captured * (closeRate / 100) * avgCommission * 12)
    return { captured, tours, annual }
  }

  const current = computeScenario(capturePct, closePct)
  const lowBand = computeScenario(60, 2)
  const baseBand = computeScenario(100, 4)
  const highBand = computeScenario(100, 6)

  const applyToBriefing = () => {
    const summary = `Illustrative real-estate estimate: ${monthlyLeads} monthly inquiries, ~${missedPct}% unanswered (${unansweredLeads}/mo), ${capturePct}% assumed capture (${current.captured}/mo), ${closePct}% assumed close rate, $${avgCommission.toLocaleString()} avg commission.`
    window.dispatchEvent(
      new CustomEvent("zoltflow:prefill-context", { detail: summary })
    )
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
    pushToast({
      title: "Illustrative Assumptions Added",
      description: `Pre-filled in briefing request (${current.captured} captured/mo modeled at ${closePct}% close).`,
      tone: "info",
    })
  }

  return (
    <SpecularCard featured className="mt-12 p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Calculator className="size-3.5" />
              <span>Real-Estate Illustrative Estimator</span>
            </div>
            <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
              Stress-test your after-hours inquiry assumptions.
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
              Modeled strictly for real-estate commission economics — not applicable as a universal formula for home-services, supplier, or other sectors.
            </p>
          </div>

          {/* Explicit Assumptions Callout */}
          <div
            role="note"
            className="rounded-lg border border-primary/30 bg-primary/[0.06] p-3.5 text-xs leading-relaxed text-foreground"
          >
            <p className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Key model assumptions (illustrative only):</strong>{" "}
                The base preset assumes <strong className="font-semibold">100% capture of unanswered inquiries</strong> and a{" "}
                <strong className="font-semibold">4% closed-transaction rate</strong> (plus 35% of captured leads scoped for a tour). Real-world capture and close rates are typically lower and vary widely.
              </span>
            </p>
          </div>

          {/* Scenario Presets */}
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Sensitivity Presets
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Estimator sensitivity presets">
              {SCENARIO_PRESETS.map((preset) => {
                const isActive = capturePct === preset.capturePct && closePct === preset.closePct
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setCapturePct(preset.capturePct)
                      setClosePct(preset.closePct)
                    }}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "border-primary/60 bg-primary text-primary-foreground"
                        : "border-border/80 bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-5">
            <SliderField
              id="roi-leads"
              label="Monthly Inbound Inquiries"
              display={`${monthlyLeads} leads`}
              min={20}
              max={300}
              step={10}
              value={monthlyLeads}
              onChange={setMonthlyLeads}
            />
            <SliderField
              id="roi-missed"
              label="Unanswered / After-Hours Share"
              display={`${missedPct}% (${unansweredLeads}/mo)`}
              min={15}
              max={55}
              step={5}
              value={missedPct}
              onChange={setMissedPct}
            />
            <SliderField
              id="roi-capture"
              label="Assumed Capture Rate on Unanswered Inquiries"
              display={`${capturePct}%`}
              min={25}
              max={100}
              step={5}
              value={capturePct}
              onChange={setCapturePct}
              note={
                capturePct === 100
                  ? "Full (100%) unanswered-inquiry capture assumption — upper-bound illustration."
                  : undefined
              }
            />
            <SliderField
              id="roi-close"
              label="Assumed Close Rate on Captured Leads"
              display={`${closePct.toFixed(1)}%`}
              min={1}
              max={8}
              step={0.5}
              value={closePct}
              onChange={setClosePct}
            />
            <SliderField
              id="roi-commission"
              label="Real-Estate Avg. Commission per Closing"
              display={`$${avgCommission.toLocaleString()}`}
              min={5000}
              max={25000}
              step={1000}
              value={avgCommission}
              onChange={setAvgCommission}
            />
          </div>
        </div>

        {/* Live Output */}
        <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-background/70 p-6 surface-specular lg:col-span-5">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Illustrative — Not Guaranteed
              </span>
              <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary">
                {closePct.toFixed(1)}% Close • {capturePct}% Capture
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Captured / Mo (Modeled)
                </p>
                <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                  <Odometer value={current.captured} triggerKey={current.captured} />
                </div>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Tours / Mo (35% Assumed)
                </p>
                <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                  <Odometer value={current.tours} triggerKey={current.tours} />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-primary/25 bg-primary/[0.06] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                Illustrative Annual Commission Modeled
              </p>
              <div className="mt-1 font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                <Odometer
                  prefix="$"
                  value={Math.round(current.annual / 1000)}
                  suffix="k"
                  triggerKey={current.annual}
                />
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
                Exact formula: {current.captured} × {closePct.toFixed(1)}% × ${avgCommission.toLocaleString()} × 12 = ${current.annual.toLocaleString()}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Not a forecast or guarantee. Actual results depend on inquiry quality, market conditions, messaging consent, broker follow-through, and real close rates.
              </p>
            </div>

            {/* Sensitivity Range Table */}
            <div className="rounded-lg border border-border/70 bg-card/50 p-3.5">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Sensitivity Range (Same Volume &amp; Commission)
              </p>
              <dl className="space-y-1.5 text-xs tabular-nums">
                <div className="flex items-center justify-between gap-2 text-muted-foreground">
                  <dt>Conservative (60% cap · 2% close)</dt>
                  <dd className="font-mono text-foreground">${lowBand.annual.toLocaleString()}</dd>
                </div>
                <div className="flex items-center justify-between gap-2 text-muted-foreground">
                  <dt>Base model (100% cap · 4% close)</dt>
                  <dd className="font-mono font-semibold text-primary">${baseBand.annual.toLocaleString()}</dd>
                </div>
                <div className="flex items-center justify-between gap-2 text-muted-foreground">
                  <dt>Optimistic (100% cap · 6% close)</dt>
                  <dd className="font-mono text-foreground">${highBand.annual.toLocaleString()}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-6">
            <Magnetic strength={5} innerStrength={2.5} className="w-full">
              <Button
                type="button"
                onClick={applyToBriefing}
                className="btn-sheen group h-11 w-full rounded-full text-xs font-medium tracking-wide cursor-pointer"
              >
                <span data-magnetic-inner className="inline-flex items-center gap-2">
                  Add Assumptions to Briefing Request
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </SpecularCard>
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
  note,
}: {
  id: string
  label: string
  display: string
  min: number
  max: number
  step: number
  value: number
  onChange: (val: number) => void
  note?: string
}) {
  const noteId = note ? `${id}-note` : undefined
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-xs">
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
        aria-describedby={noteId}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      />
      {note && (
        <p id={noteId} className="text-[11px] text-primary/90">
          {note}
        </p>
      )}
    </div>
  )
}
