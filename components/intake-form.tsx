"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Magnetic } from "@/components/ui/magnetic"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowRight, Loader2, AlertCircle } from "lucide-react"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { useToast } from "@/components/ui/toast-stack"
import { supabase } from "@/lib/supabase"

type Fields = {
  name: string
  email: string
  company: string
  software: string
  missedLeads: string
}

type Errors = Partial<Record<keyof Fields, string>>

const SOFTWARE_OPTIONS = [
  "Salesforce",
  "Follow Up Boss",
  "KvCORE",
  "Buildium",
  "AppFolio",
  "HubSpot",
  "Zoho CRM",
  "Other / Custom CRM",
]

export function IntakeForm() {
  const { pushToast } = useToast()
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    software: "",
    missedLeads: "",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Errors = {}
    if (!fields.name.trim()) {
      next.name = "Please provide your full name."
    }

    if (!fields.email.trim()) {
      next.email = "Please provide your business email."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid business email address."
    }

    if (!fields.company.trim()) {
      next.company = "Tell us your company or brokerage name."
    }

    if (!fields.software) {
      next.software = "Select your current CRM or property management system."
    }

    if (!fields.missedLeads.trim()) {
      next.missedLeads = "An estimate helps us prepare your audit."
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitError("")

    if (!validate()) return

    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("leads").insert([
        {
          name: fields.name.trim(),
          email: fields.email.trim(),
          practice_name: fields.company.trim(),
          practice_management_software: fields.software || null,
          additional_notes: `Estimated weekly unhandled inquiries: ${fields.missedLeads.trim()}`,
        },
      ])

      if (error) {
        console.error("Supabase submission error:", error)
        setSubmitError(
          "We encountered a temporary connection issue. Please contact us directly at zolt.ai.staff@gmail.com."
        )
        setIsSubmitting(false)
        return
      }

      setSubmittedEmail(fields.email.trim())
      setSubmitted(true)
      pushToast({
        title: "Briefing Request Received",
        description: `Scoping review queued for ${fields.company.trim()}. Email follow-up within 24 business hours.`,
        tone: "success",
      })
    } catch (err) {
      console.error("Network error during submission:", err)
      setSubmitError("Connection issue. Please verify your internet connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border/80 bg-card/70 p-10 text-center shadow-md backdrop-blur-sm">
        <div className="mb-2 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
          <AnimatedCheck active className="size-7" />
        </div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          Request Received
        </h3>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          {`Thank you, ${fields.name.trim().split(" ")[0] || "there"}. This does not immediately book a calendar slot or activate an integration. We will review your details and contact `}
          <span className="font-medium text-foreground">{submittedEmail}</span>
          {` within 24 business hours to coordinate a briefing.`}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/85 p-6 shadow-md surface-specular backdrop-blur-sm sm:p-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Full Name
          </Label>
          <Input
            id="apply-name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Sarah Mitchell"
            aria-invalid={!!errors.name}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Business Email
          </Label>
          <Input
            id="apply-email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="sarah@mitchellrealty.com"
            type="email"
            aria-invalid={!!errors.email}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-company" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Brokerage or Company Name
          </Label>
          <Input
            id="apply-company"
            value={fields.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Mitchell Realty Group (Miami, FL)"
            aria-invalid={!!errors.company}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
          />
          {errors.company && <p className="text-xs text-destructive">{errors.company}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-software" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Primary CRM / Platform
          </Label>
          <Select
            value={fields.software}
            onValueChange={(v) => update("software", v ?? "")}
            disabled={isSubmitting}
          >
            <SelectTrigger
              id="apply-software"
              aria-invalid={!!errors.software}
              className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary w-full"
            >
              <SelectValue placeholder="Select current CRM / management software" />
            </SelectTrigger>
            <SelectContent>
              {SOFTWARE_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.software && <p className="text-xs text-destructive">{errors.software}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-missedLeads" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Estimated Weekly Missed / After-Hours Inquiries
          </Label>
          <Input
            id="apply-missedLeads"
            value={fields.missedLeads}
            onChange={(e) => update("missedLeads", e.target.value)}
            placeholder="e.g. 20–35 calls or texts per week"
            aria-invalid={!!errors.missedLeads}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
          />
          {errors.missedLeads && <p className="text-xs text-destructive">{errors.missedLeads}</p>}
        </div>

        {submitError && (
          <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 p-3.5">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
            <p className="text-xs leading-relaxed text-destructive">{submitError}</p>
          </div>
        )}

        <Magnetic strength={6} innerStrength={3} disabled={isSubmitting} className="mt-2 w-full">
          <Button
            type="submit"
            size="lg"
            className="btn-sheen group h-12 w-full rounded-full text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
            disabled={isSubmitting}
          >
            <span data-magnetic-inner className="inline-flex items-center gap-2">
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Verifying &amp; Transmitting...
                </>
              ) : (
                <>
                  Submit Briefing Request
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </span>
          </Button>
        </Magnetic>
        <p className="text-center text-xs text-muted-foreground">
          Request review only • Email follow-up within 24 business hours from zolt.ai.staff@gmail.com
        </p>
      </div>
    </form>
  )
}
