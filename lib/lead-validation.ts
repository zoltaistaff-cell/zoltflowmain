// Explicit allowlists duplicated cleanly to keep validation zero-alias and testable under Node.
const ALLOWED_INDUSTRIES = new Set([
  "Real Estate and Property Management",
  "Wealth Market",
  "Wealth Management and Financial Advisory",
  "Mortgage and Lending Brokerages",
  "Insurance Brokerages",
  "Investment Firms",
  "Luxury Goods and Services",
  "High-Ticket Professional Services",
  "Other",
])
const ALLOWED_SOFTWARE = new Set([
  "Salesforce",
  "HubSpot",
  "Follow Up Boss",
  "Redtail / Wealthbox",
  "Applied Epic / HawkSoft",
  "Encompass / Jungo",
  "Buildium / AppFolio",
  "Zoho CRM",
  "Other / Custom System",
])

export const MAX_BODY_BYTES = 16_384 // 16 KB
export const MAX_NAME_LEN = 120
export const MAX_EMAIL_LEN = 160
export const MAX_COMPANY_LEN = 160
export const MAX_NOTES_LEN = 1200
export const MAX_MISSED_LEADS_LEN = 300
export const MAX_TURNSTILE_LEN = 2048

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const ALLOWED_FIELDS = new Set([
  "source",
  "name",
  "email",
  "company",
  "industry",
  "software",
  "notes",
  "missedLeads",
  "website",
  "turnstileToken",
])

const ALLOWED_SOURCES = new Set(["contact", "intake"])

export type LeadSource = "contact" | "intake"

export interface ValidatedLeadPayload {
  source: LeadSource
  name: string
  email: string
  company: string
  software: string | null
  additionalNotes: string | null
  turnstileToken: string
  honeypotTriggered: boolean
}

export type ValidationResult =
  | { ok: true; data: ValidatedLeadPayload }
  | { ok: false; status: 400 | 422; error: string; fieldErrors?: Record<string, string> }

function stripControlChars(value: string): string {
  // Preserve newlines/tabs only where multi-line notes are allowed separately
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim()
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function validateLeadSubmission(raw: unknown): ValidationResult {
  if (!isPlainObject(raw)) {
    return { ok: false, status: 400, error: "Invalid request payload." }
  }

  // Strict field allowlisting
  for (const key of Object.keys(raw)) {
    if (!ALLOWED_FIELDS.has(key)) {
      return { ok: false, status: 400, error: "Unexpected field in request." }
    }
  }

  const fieldErrors: Record<string, string> = {}

  const sourceVal = typeof raw.source === "string" ? raw.source.trim() : "contact"
  if (!ALLOWED_SOURCES.has(sourceVal)) {
    return { ok: false, status: 400, error: "Invalid submission source." }
  }
  const source = sourceVal as LeadSource

  // Honeypot field (`website`): must be empty or omitted
  const website = typeof raw.website === "string" ? raw.website.trim() : ""
  if (raw.website !== undefined && typeof raw.website !== "string") {
    return { ok: false, status: 400, error: "Invalid field type." }
  }
  const honeypotTriggered = website.length > 0

  const name = typeof raw.name === "string" ? stripControlChars(raw.name) : ""
  const email = typeof raw.email === "string" ? stripControlChars(raw.email) : ""
  const company = typeof raw.company === "string" ? stripControlChars(raw.company) : ""
  const industry = typeof raw.industry === "string" ? stripControlChars(raw.industry) : ""
  const software = typeof raw.software === "string" ? stripControlChars(raw.software) : ""
  const notes = typeof raw.notes === "string" ? stripControlChars(raw.notes) : ""
  const missedLeads = typeof raw.missedLeads === "string" ? stripControlChars(raw.missedLeads) : ""
  const turnstileToken =
    typeof raw.turnstileToken === "string" ? raw.turnstileToken.trim() : ""

  if (honeypotTriggered) {
    // Allow caller to short-circuit cleanly without revealing detection or touching DB
    return {
      ok: true,
      data: {
        source,
        name: "",
        email: "",
        company: "",
        software: null,
        additionalNotes: null,
        turnstileToken: "",
        honeypotTriggered: true,
      },
    }
  }

  if (!name) fieldErrors.name = "Please enter your full name."
  else if (name.length > MAX_NAME_LEN) {
    fieldErrors.name = `Name must be ${MAX_NAME_LEN} characters or fewer.`
  }

  if (!email) fieldErrors.email = "Please enter your business email."
  else if (email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    fieldErrors.email = "Please enter a valid email address."
  }

  if (!company) fieldErrors.company = "Please enter your company name."
  else if (company.length > MAX_COMPANY_LEN) {
    fieldErrors.company = `Company name must be ${MAX_COMPANY_LEN} characters or fewer.`
  }

  if (industry && !ALLOWED_INDUSTRIES.has(industry)) {
    fieldErrors.industry = "Please select a valid industry option."
  }

  if (source === "intake" && !software) {
    fieldErrors.software = "Select your current CRM or platform."
  } else if (software && !ALLOWED_SOFTWARE.has(software)) {
    fieldErrors.software = "Please select a valid platform option."
  }

  if (notes.length > MAX_NOTES_LEN) {
    fieldErrors.notes = `Notes must be ${MAX_NOTES_LEN} characters or fewer.`
  }

  if (source === "intake") {
    if (!missedLeads) {
      fieldErrors.missedLeads = "An approximate volume helps us prepare."
    } else if (missedLeads.length > MAX_MISSED_LEADS_LEN) {
      fieldErrors.missedLeads = `Please keep this under ${MAX_MISSED_LEADS_LEN} characters.`
    }
  } else if (missedLeads.length > MAX_MISSED_LEADS_LEN) {
    fieldErrors.missedLeads = `Please keep this under ${MAX_MISSED_LEADS_LEN} characters.`
  }

  if (!turnstileToken || turnstileToken.length > MAX_TURNSTILE_LEN) {
    fieldErrors.turnstileToken = "Please complete the verification check and try again."
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      status: 422,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    }
  }

  const noteParts = [
    `Source: ${source}`,
    industry ? `Industry: ${industry}` : "",
    missedLeads ? `Estimated weekly unhandled inquiries: ${missedLeads}` : "",
    notes,
  ].filter(Boolean)

  return {
    ok: true,
    data: {
      source,
      name,
      email: email.toLowerCase(),
      company,
      software: software || null,
      additionalNotes: noteParts.length ? noteParts.join("\n").slice(0, 1800) : null,
      turnstileToken,
      honeypotTriggered: false,
    },
  }
}

export function extractAllowedOriginCheck(
  originHeader: string | null,
  hostHeader: string | null,
  configuredOriginsCsv: string | undefined
): boolean {
  if (!originHeader) return true // Non-browser/same-origin clients without Origin header
  let parsedOrigin: URL
  try {
    parsedOrigin = new URL(originHeader)
  } catch {
    return false
  }

  const allowedList = (configuredOriginsCsv ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

  if (allowedList.length > 0) {
    return allowedList.includes(parsedOrigin.origin.toLowerCase())
  }

  if (!hostHeader) return false
  return parsedOrigin.host.toLowerCase() === hostHeader.toLowerCase()
}
