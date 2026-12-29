export interface EstimatorInputs {
  monthlyInquiries: number
  unansweredPct: number
  recoveryPct: number
  conversionPct: number
  avgCustomerValue: number
  adminHoursPerMonth: number
  hourlyLaborCost: number
}

export interface EstimatorResult {
  unansweredPerMonth: number
  recoveredPerMonth: number
  convertedPerMonth: number
  annualRevenueOpportunity: number
  annualAdminHoursSaved: number
  annualAdminCostSavings: number
}

export type ScenarioId = "conservative" | "moderate" | "optimistic"

export interface ScenarioMultiplier {
  id: ScenarioId
  label: string
  description: string
  recoveryFactor: number
  conversionFactor: number
  adminReductionPct: number
}

export const SCENARIOS: Record<ScenarioId, ScenarioMultiplier> = {
  conservative: {
    id: "conservative",
    label: "Conservative",
    description: "75% of entered recovery and conversion rates, 30% admin time reduction.",
    recoveryFactor: 0.75,
    conversionFactor: 0.75,
    adminReductionPct: 30,
  },
  moderate: {
    id: "moderate",
    label: "Moderate",
    description: "100% of entered recovery and conversion rates, 45% admin time reduction.",
    recoveryFactor: 1.0,
    conversionFactor: 1.0,
    adminReductionPct: 45,
  },
  optimistic: {
    id: "optimistic",
    label: "Optimistic",
    description: "115% of entered recovery and conversion rates (capped at 90%), 60% admin time reduction.",
    recoveryFactor: 1.15,
    conversionFactor: 1.15,
    adminReductionPct: 60,
  },
}

export function calculateOpportunity(
  inputs: EstimatorInputs,
  scenario: ScenarioId
): EstimatorResult {
  const mult = SCENARIOS[scenario]

  const effectiveRecoveryPct = Math.min(90, Math.max(0, inputs.recoveryPct * mult.recoveryFactor))
  const effectiveConversionPct = Math.min(40, Math.max(0, inputs.conversionPct * mult.conversionFactor))

  const unansweredPerMonth = (inputs.monthlyInquiries * inputs.unansweredPct) / 100
  const recoveredPerMonth = (unansweredPerMonth * effectiveRecoveryPct) / 100
  const convertedPerMonth = (recoveredPerMonth * effectiveConversionPct) / 100
  const annualRevenueOpportunity = Math.round(convertedPerMonth * inputs.avgCustomerValue * 12)

  const annualAdminHoursSaved = Math.round(
    inputs.adminHoursPerMonth * (mult.adminReductionPct / 100) * 12
  )
  const annualAdminCostSavings = Math.round(annualAdminHoursSaved * inputs.hourlyLaborCost)

  return {
    unansweredPerMonth: Math.round(unansweredPerMonth * 10) / 10,
    recoveredPerMonth: Math.round(recoveredPerMonth * 10) / 10,
    convertedPerMonth: Math.round(convertedPerMonth * 100) / 100,
    annualRevenueOpportunity,
    annualAdminHoursSaved,
    annualAdminCostSavings,
  }
}
