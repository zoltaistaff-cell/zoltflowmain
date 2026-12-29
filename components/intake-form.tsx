"use client"

import type React from "react"
import { useCallback, useState } from "react"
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
import { TurnstileWidget } from "@/components/turnstile-widget"
import { ArrowRight, Loader2, AlertCircle } from "lucide-react"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { useToast } from "@/components/ui/toast-stack"
import { CONTACT_EMAIL, PRIMARY_CTA_LABEL, SOFTWARE_OPTIONS } from "@/lib/content"

type Fields = {
  name: string
  email: string
  company: string
  software: string
  missedLeads: string
  turnstileToken: string
}

type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function IntakeForm() {
  const { pushToast } = useToast()
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    software: "",
    missedLeads: "",
    turnstileToken: "",
  })
  const [honeypot, setHoneypot] = useState("")
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const update = useCallback(<K extends keyof Fields>(key: K, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }, [])

  const handleTurnstileToken = useCallback(
    (token: string) => update("turnstileToken", token),
    [update]
  )

  function validate(): boolean {
    const next: Errors = {}
    if (!fields.name.trim()) next.name = "Please enter your full name."
    if (!fields.email.trim()) next.email = "Please enter your business email."
    else if (!EMAIL_RE.test(fields.email.trim())) next.email = "Enter a valid email address."
    if (!fields.company.trim()) next.company = "Please enter your company name."
    if (!fields.software) next.software = "Select your current CRM or platform."
    if (!fields.missedLeads.trim()) next.missedLeads = "An approximate volume helps us prepare."
    if (!fields.turnstileToken) {
      next.turnstileToken = "Please complete the verification check before submitting."
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isSubmitting) return
    setSubmitError("")

    if (!validate()) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "intake",
          name: fields.name.trim(),
          email: fields.email.trim(),
          company: fields.company.trim(),
          software: fields.software,
          missedLeads: fields.missedLeads.trim(),
          website: honeypot,
          turnstileToken: fields.turnstileToken,
        }),
      })

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        error?: string
        fieldErrors?: Errors
      } | null

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) setErrors(result.fieldErrors)
        setSubmitError(
          result?.error ?? `Unable to submit your request right now. Please email ${CONTACT_EMAIL}.`
        )
        setTurnstileResetSignal((prev) => prev + 1)
        return
      }

      setSubmittedEmail(fields.email.trim())
      setSubmitted(true)
      setTurnstileResetSignal((prev) => prev + 1)
      pushToast({
        title: "Intake request received",
        description: `We will follow up with ${fields.company.trim()} within one business day.`,
        tone: "success",
      })
    } catch {
      setSubmitError(`Connection issue. Please retry or email ${CONTACT_EMAIL}.`)
      setTurnstileResetSignal((prev) => prev + 1)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border/80 bg-card/80 p-10 text-center shadow-md"
      >
        <div className="mb-2 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
          <AnimatedCheck active className="size-7" />
        </div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          Request received
        </h3>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          Thank you, {fields.name.trim().split(" ")[0] || "there"}. This does not immediately book a calendar slot. We will contact{" "}
          <span className="font-medium text-foreground">{submittedEmail}</span> within one business day to coordinate a strategy call.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-6 shadow-md surface-specular sm:p-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
      <div className="flex flex-col gap-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="apply-website">Leave this field empty</label>
          <input
            id="apply-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-name" className="text-xs font-medium text-foreground">
            Full name
          </Label>
          <Input
            id="apply-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            required
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Sarah Mitchell"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "apply-name-error" : undefined}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
          />
          {errors.name && (
            <p id="apply-name-error" role="alert" className="text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-email" className="text-xs font-medium text-foreground">
            Business email
          </Label>
          <Input
            id="apply-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="sarah@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "apply-email-error" : undefined}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
          />
          {errors.email && (
            <p id="apply-email-error" role="alert" className="text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-company" className="text-xs font-medium text-foreground">
            Company name
          </Label>
          <Input
            id="apply-company"
            name="organization"
            autoComplete="organization"
            maxLength={160}
            required
            value={fields.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder="Mitchell Advisory Group"
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "apply-company-error" : undefined}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
          />
          {errors.company && (
            <p id="apply-company-error" role="alert" className="text-xs text-destructive">
              {errors.company}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-software" className="text-xs font-medium text-foreground">
            Primary CRM or platform
          </Label>
          <Select
            value={fields.software}
            onValueChange={(v) => update("software", v ?? "")}
            disabled={isSubmitting}
          >
            <SelectTrigger
              id="apply-software"
              aria-invalid={!!errors.software}
              aria-describedby={errors.software ? "apply-software-error" : undefined}
              className="h-11 w-full rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
            >
              <SelectValue placeholder="Select current platform" />
            </SelectTrigger>
            <SelectContent>
              {SOFTWARE_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.software && (
            <p id="apply-software-error" role="alert" className="text-xs text-destructive">
              {errors.software}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="apply-missedLeads" className="text-xs font-medium text-foreground">
            Approximate weekly unhandled inquiries
          </Label>
          <Input
            id="apply-missedLeads"
            maxLength={300}
            required
            value={fields.missedLeads}
            onChange={(e) => update("missedLeads", e.target.value)}
            placeholder="e.g. 15 to 25 calls or web requests per week"
            aria-invalid={!!errors.missedLeads}
            aria-describedby={errors.missedLeads ? "apply-missed-error" : undefined}
            disabled={isSubmitting}
            className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
          />
          {errors.missedLeads && (
            <p id="apply-missed-error" role="alert" className="text-xs text-destructive">
              {errors.missedLeads}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <TurnstileWidget
            action="intake"
            onTokenChange={handleTurnstileToken}
            resetSignal={turnstileResetSignal}
          />
          {errors.turnstileToken && (
            <p role="alert" className="text-xs text-destructive">
              {errors.turnstileToken}
            </p>
          )}
        </div>

        {submitError && (
          <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 p-3.5">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-destructive">{submitError}</p>
          </div>
        )}

        <Magnetic strength={5} innerStrength={2.5} disabled={isSubmitting} className="mt-1 w-full">
          <Button
            type="submit"
            size="lg"
            className="btn-sheen group h-12 w-full rounded-full text-sm font-medium tracking-wide shadow-sm cursor-pointer"
            disabled={isSubmitting}
          >
            <span data-magnetic-inner className="inline-flex items-center gap-2">
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                <>
                  {PRIMARY_CTA_LABEL}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </>
              )}
            </span>
          </Button>
        </Magnetic>
        <p className="text-center text-xs text-muted-foreground">
          Reply within one business day from {CONTACT_EMAIL}
        </p>
      </div>
    </form>
  )
}
