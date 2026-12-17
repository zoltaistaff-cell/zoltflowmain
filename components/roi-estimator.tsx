"use client"

import * as React from "react"
import { ArrowRight, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Magnetic } from "@/components/ui/magnetic"
import { SpecularCard } from "@/components/ui/specular-card"
import { Odometer } from "@/components/ui/odometer"
import { useToast } from "@/components/ui/toast-stack"

/**
 * Interactive missed-lead recovery estimator using user-supplied volume
 * and conservative benchmark conversion math (clearly labeled illustrative).
 */
export function RoiEstimator() {
  const { pushToast } = useToast()
  const [monthlyLeads, setMonthlyLeads] = React.useState(120)
  const [missedPct, setMissedPct] = React.useState(30)
  const [avgCommission, setAvgCommission] = React.useState(11000)

  const recoveredLeads = Math.round((monthlyLeads * missedPct) / 100)
  const projectedTours = Math.max(1, Math.round(recoveredLeads * 0.35))
  // Conservative 4% closed-transaction rate on recovered after-hours inquiries
  const annualGciProtected = Math.round(recoveredLeads * 0.04 * avgCommission * 12)

  const applyToBriefing = () => {
    const summary = `Estimated ${monthlyLeads} monthly inquiries (~${missedPct}% after-hours/unanswered, ~$${avgCommission.toLocaleString()} avg commission). Looking to scope recovery of ~${recoveredLeads} leads/mo.`
    window.dispatchEvent(
      new CustomEvent("zoltflow:prefill-context", { detail: summary })
    )
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
    pushToast({
      title: "Volume Estimate Added to Briefing",
      description: `${recoveredLeads} recovered inquiries/mo pre-filled in your request.`,
      tone: "info",
    })
  }

  return (
    <SpecularCard featured className="mt-12 p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Calculator className="size-3.5" />
              <span>Pipeline Recovery Estimator</span>
            </div>
            <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
              Model your brokerage&apos;s after-hours leakage.
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
              Adjust your volume below to estimate how many missed inquiries ZoltFlow would capture before they reach a competing agent.
            </p>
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
              display={`${missedPct}%`}
              min={15}
              max={55}
              step={5}
              value={missedPct}
              onChange={setMissedPct}
            />
            <SliderField
              id="roi-commission"
              label="Average Commission per Closing"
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
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Illustrative Projection
              </span>
              <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary">
                4% Close Model
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Leads Captured / Mo
                </p>
                <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                  <Odometer value={recoveredLeads} triggerKey={recoveredLeads} />
                </div>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Tours Scoped / Mo
                </p>
                <div className="mt-1 font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                  <Odometer value={projectedTours} triggerKey={projectedTours} />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-primary/25 bg-primary/[0.06] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                Illustrative Annual Commission Protected
              </p>
              <div className="mt-1 font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                <Odometer
                  prefix="$"
                  value={Math.round(annualGciProtected / 1000)}
                  suffix="k+"
                  triggerKey={annualGciProtected}
                />
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                Simulation estimate based strictly on your inputs. Actual brokerage outcomes depend on market pricing and close rate.
              </p>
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
                  Scope This Volume on Call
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
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id} className="font-medium text-foreground">
          {label}
        </label>
        <span className="font-mono font-semibold text-primary tabular-nums">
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
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary"
      />
    </div>
  )
}
