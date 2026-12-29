"use client"

import type React from "react"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Magnetic } from "@/components/ui/magnetic"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TurnstileWidget } from "@/components/turnstile-widget"
import { ArrowRight, Clock, Mail, MessageSquare, Loader2, AlertCircle } from "lucide-react"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { useToast } from "@/components/ui/toast-stack"
import { CONTACT_EMAIL, INDUSTRIES, PRIMARY_CTA_LABEL, SOFTWARE_OPTIONS } from "@/lib/content"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactForm() {
  const { pushToast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [industry, setIndustry] = useState("")
  const [software, setSoftware] = useState("")
  const [context, setContext] = useState("")
  const [honeypot, setHoneypot] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0)
  const [showOptional, setShowOptional] = useState(false)

  const [submitted, setSubmitted] = useState(false)
  const [submittedName, setSubmittedName] = useState("")
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token)
    if (token) {
      setErrors((prev) => ({ ...prev, turnstileToken: "" }))
    }
  }, [])

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail === "string" && detail.trim()) {
        setContext(detail.slice(0, 1200))
        setShowOptional(true)
        setSubmitted(false)
      }
    }
    window.addEventListener("zoltflow:prefill-context", onPrefill)
    return () => window.removeEventListener("zoltflow:prefill-context", onPrefill)
  }, [])

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanCompany = company.trim()

    if (!cleanName) errs.name = "Please enter your full name."
    else if (cleanName.length > 120) errs.name = "Name must be 120 characters or fewer."

    if (!cleanEmail) {
      errs.email = "Please enter your business email."
    } else if (cleanEmail.length > 160 || !EMAIL_RE.test(cleanEmail)) {
      errs.email = "Please enter a valid email address."
    }

    if (!cleanCompany) errs.company = "Please enter your company name."
    else if (cleanCompany.length > 160) errs.company = "Company name must be 160 characters or fewer."

    if (!turnstileToken) {
      errs.turnstileToken = "Please complete the verification check before submitting."
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
          source: "contact",
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          industry: industry || "",
          software: software || "",
          notes: context.trim(),
          website: honeypot,
          turnstileToken,
        }),
      })

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        error?: string
        fieldErrors?: Record<string, string>
      } | null

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) {
          setErrors(result.fieldErrors)
        }
        setSubmitError(
          result?.error ??
            `Unable to submit your request right now. Please email ${CONTACT_EMAIL}.`
        )
        setTurnstileResetSignal((prev) => prev + 1)
        return
      }

      setSubmittedName(name.trim().split(" ")[0] || "there")
      setSubmittedEmail(email.trim())
      setSubmitted(true)
      setTurnstileResetSignal((prev) => prev + 1)
      pushToast({
        title: "Strategy call request received",
        description: `We will follow up at ${email.trim()} within one business day.`,
        tone: "success",
      })
    } catch {
      setSubmitError(
        `Network issue while sending your request. Please check your connection or email ${CONTACT_EMAIL}.`
      )
      setTurnstileResetSignal((prev) => prev + 1)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-b border-border/70 bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 className="font-heading text-fluid-h2 font-semibold text-foreground">
            {PRIMARY_CTA_LABEL}.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Share a few details about your business and inquiry workflow. Submitting this form sends a request for review; it does not immediately book a calendar slot.
          </p>

          <ul className="mt-8 grid gap-4 text-sm text-muted-foreground">
            <li className="flex items-center gap-3.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <MessageSquare className="size-4" aria-hidden="true" />
              </div>
              <span>1. Share your name, email, and company</span>
            </li>
            <li className="flex items-center gap-3.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <Clock className="size-4" aria-hidden="true" />
              </div>
              <span>2. Email reply within one business day to schedule</span>
            </li>
            <li className="flex items-center gap-3.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <Mail className="size-4" aria-hidden="true" />
              </div>
              <span>
                Direct email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                >
                  {CONTACT_EMAIL}
                </a>
              </span>
            </li>
          </ul>

          <p className="mt-8 max-w-md text-xs leading-relaxed text-muted-foreground">
            Please share only high-level operational context in this form. Do not include client financial data, account numbers, or sensitive personal records.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-6 shadow-md surface-specular sm:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
              <div className="mb-6 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <AnimatedCheck active className="size-7" />
              </div>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                Request received, {submittedName}.
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                We saved your details and will reply to{" "}
                <span className="font-medium text-foreground">{submittedEmail}</span>{" "}
                within one business day to propose a strategy call time.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSubmitted(false)
                  setContext("")
                }}
                className="mt-6 rounded-full cursor-pointer"
              >
                Send another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-name" className="text-xs font-medium text-foreground">
                  Full name
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }))
                  }}
                  placeholder="Sarah Mitchell"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-email" className="text-xs font-medium text-foreground">
                  Business email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }))
                  }}
                  placeholder="sarah@company.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-company" className="text-xs font-medium text-foreground">
                  Company name
                </Label>
                <Input
                  id="contact-company"
                  name="organization"
                  autoComplete="organization"
                  maxLength={160}
                  required
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value)
                    if (errors.company) setErrors((prev) => ({ ...prev, company: "" }))
                  }}
                  placeholder="Mitchell Advisory Group"
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? "contact-company-error" : undefined}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
                />
                {errors.company && (
                  <p id="contact-company-error" role="alert" className="text-xs text-destructive">
                    {errors.company}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  aria-expanded={showOptional}
                  aria-controls="contact-optional-fields"
                  onClick={() => setShowOptional((prev) => !prev)}
                  className="cursor-pointer text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {showOptional ? "Hide optional details" : "Add industry, CRM, or workflow notes (optional)"}
                </button>
              </div>

              {showOptional && (
                <div id="contact-optional-fields" className="grid gap-4 border-t border-border/60 pt-4">
                  <div className="grid gap-2">
                    <Label htmlFor="contact-industry" className="text-xs font-medium text-foreground">
                      Industry
                    </Label>
                    <Select
                      value={industry}
                      onValueChange={(val) => setIndustry(val ?? "")}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger
                        id="contact-industry"
                        className="h-11 w-full rounded-lg border-border/80 bg-background/60 px-3.5 text-sm"
                      >
                        <SelectValue placeholder="Select an industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map((item) => (
                          <SelectItem key={item.slug} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="contact-software" className="text-xs font-medium text-foreground">
                      Current CRM or platform
                    </Label>
                    <Select
                      value={software}
                      onValueChange={(val) => setSoftware(val ?? "")}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger
                        id="contact-software"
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
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="contact-context" className="text-xs font-medium text-foreground">
                      Workflow notes
                    </Label>
                    <Textarea
                      id="contact-context"
                      maxLength={1200}
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      disabled={isSubmitting}
                      rows={3}
                      placeholder="Briefly describe where inquiries slow down or take too much manual work."
                      className="rounded-lg border-border/80 bg-background/60 p-3.5 text-sm"
                    />
                  </div>
                </div>
              )}

              <div className="grid gap-1.5">
                <TurnstileWidget
                  action="contact"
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
                  disabled={isSubmitting}
                  className="btn-sheen group h-12 w-full rounded-full text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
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
                Email response within one business day. Request form only, no instant booking.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
