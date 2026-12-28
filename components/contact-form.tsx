"use client"

import type React from "react"
import { useEffect, useState } from "react"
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
import { ArrowRight, Clock, Phone, MessageSquare, Loader2, AlertCircle } from "lucide-react"
import { AnimatedCheck } from "@/components/ui/animated-check"
import { useToast } from "@/components/ui/toast-stack"
import { supabase } from "@/lib/supabase"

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

export function ContactForm() {
  const { pushToast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [software, setSoftware] = useState("")
  const [context, setContext] = useState("")

  const [submitted, setSubmitted] = useState(false)
  const [submittedName, setSubmittedName] = useState("")
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail === "string" && detail.trim()) {
        setContext(detail)
        setSubmitted(false)
      }
    }
    window.addEventListener("zoltflow:prefill-context", onPrefill)
    return () => window.removeEventListener("zoltflow:prefill-context", onPrefill)
  }, [])

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = "Please provide your full name."
    if (!email.trim()) {
      errs.email = "Please provide your email address."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid business email."
    }
    if (!company.trim()) errs.company = "Please provide your company or brokerage name."

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError("")

    if (!validate()) return

    setIsSubmitting(true)

    try {
      // Mapping clean form fields to the Supabase schema columns
      const { error } = await supabase.from("leads").insert([
        {
          name: name.trim(),
          email: email.trim(),
          practice_name: company.trim(),
          practice_management_software: software || null,
          additional_notes: context.trim() || null,
        },
      ])

      if (error) {
        console.error("Supabase insert error:", error)
        setSubmitError(
          "We encountered a temporary connection issue. Please email us directly at zolt.ai.staff@gmail.com and we will prioritize your request."
        )
        setIsSubmitting(false)
        return
      }

      setSubmittedName(name.trim().split(" ")[0] || "there")
      setSubmittedEmail(email.trim())
      setSubmitted(true)
      pushToast({
        title: "Briefing Request Received",
        description: `We will email ${email.trim()} within 24 business hours to coordinate a time.`,
        tone: "success",
      })
    } catch (err) {
      console.error("Network submission error:", err)
      setSubmitError("Network connectivity issue. Please check your connection and retry.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-b border-border/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Direct Consultation
          </p>
          <h2 className="font-heading text-balance text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            Request a 15-minute briefing.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            This form submits a briefing request — it does not immediately book a calendar slot. We review your inquiry workflow and reply by email within 24 business hours to propose a time.
          </p>

          <ul className="mt-8 grid gap-4 text-sm text-muted-foreground">
            <li className="flex items-center gap-3.5">
              <div className="flex size-7 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <Clock className="size-3.5" />
              </div>
              <span>1. Submit your inquiry volume and CRM context</span>
            </li>
            <li className="flex items-center gap-3.5">
              <div className="flex size-7 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <Phone className="size-3.5" />
              </div>
              <span>2. Email reply within 24 business hours to coordinate a slot</span>
            </li>
            <li className="flex items-center gap-3.5">
              <div className="flex size-7 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <MessageSquare className="size-3.5" />
              </div>
              <span>3. Discuss scope, integration feasibility, and assumptions</span>
            </li>
          </ul>

          <div className="mt-10 rounded-xl border border-border/70 bg-card/40 p-5">
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Data Note:</strong> Please share only high-level operational context in this form. Formal confidentiality/NDA terms can be arranged before sharing private brokerage or client records.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/85 p-6 shadow-md surface-specular backdrop-blur-sm sm:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px champagne-hairline" />
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-6 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <AnimatedCheck active className="size-7" />
              </div>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                Briefing Request Received, {submittedName}.
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                No calendar slot has been booked yet. We saved your request and will reply to{" "}
                <span className="font-medium text-foreground">{submittedEmail}</span> within 24 business hours from zolt.ai.staff@gmail.com to coordinate a 15-minute briefing.
              </p>
              <div className="mt-8 rounded-xl border border-border/60 bg-background/50 px-5 py-3.5">
                <p className="text-xs text-muted-foreground">
                  Immediate inquiry?{" "}
                  <a
                    href="mailto:zolt.ai.staff@gmail.com"
                    className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    zolt.ai.staff@gmail.com
                  </a>
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              <div className="grid gap-2">
                <Label htmlFor="contact-name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Your Full Name
                </Label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }))
                  }}
                  placeholder="e.g. Sarah Mitchell"
                  aria-invalid={!!errors.name}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Business Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }))
                  }}
                  placeholder="sarah@mitchellrealty.com"
                  aria-invalid={!!errors.email}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-company" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Brokerage or Company Name
                </Label>
                <Input
                  id="contact-company"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value)
                    if (errors.company) setErrors((prev) => ({ ...prev, company: "" }))
                  }}
                  placeholder="e.g. Mitchell Realty Group"
                  aria-invalid={!!errors.company}
                  disabled={isSubmitting}
                  className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary"
                />
                {errors.company && <p className="text-xs text-destructive">{errors.company}</p>}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="contact-software" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Primary CRM / Management Software
                </Label>
                <Select
                  value={software}
                  onValueChange={(val) => setSoftware(val ?? "")}
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="contact-software"
                    className="h-11 rounded-lg border-border/80 bg-background/50 px-3.5 text-sm transition-colors focus-visible:border-primary w-full"
                  >
                    <SelectValue placeholder="Select current CRM / software platform" />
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
                <Label htmlFor="contact-context" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Current Operational Focus or Challenge <span className="text-muted-foreground/60">(Optional)</span>
                </Label>
                <Textarea
                  id="contact-context"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  disabled={isSubmitting}
                  rows={3}
                  placeholder="e.g. High volume of after-hours Zillow and website inquiries currently slipping to voicemail."
                  className="rounded-lg border-border/80 bg-background/50 p-3.5 text-sm transition-colors focus-visible:border-primary"
                />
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
                  disabled={isSubmitting}
                  className="btn-sheen group h-12 w-full rounded-full text-sm font-medium tracking-wide shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
                >
                  <span data-magnetic-inner className="inline-flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        Request a Briefing
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </span>
                </Button>
              </Magnetic>
              <p className="text-center text-xs text-muted-foreground">
                Email follow-up within 24 business hours from zolt.ai.staff@gmail.com • Not an instant calendar booking
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
