import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import {
  extractAllowedOriginCheck,
  MAX_BODY_BYTES,
  validateLeadSubmission,
} from "../lib/lead-validation.ts"
import { verifyTurnstileToken } from "../lib/turnstile.ts"
import { calculateOpportunity } from "../lib/estimator.ts"

const VALID_CONTACT = {
  source: "contact",
  name: "Sarah Mitchell",
  email: "sarah@example-advisory.test",
  company: "Mitchell Advisory Group",
  industry: "Wealth Management and Financial Advisory",
  software: "Salesforce",
  notes: "Looking to streamline after-hours consultation intake.",
  website: "",
  turnstileToken: "synthetic-test-token-123456",
}

describe("Lead validation & allowlisting", () => {
  it("accepts valid contact submission and normalizes email", () => {
    const res = validateLeadSubmission({ ...VALID_CONTACT, email: "  Sarah@Example.TEST  " })
    assert.equal(res.ok, true)
    assert.equal(res.data.email, "sarah@example.test")
    assert.equal(res.data.honeypotTriggered, false)
    assert.ok(res.data.additionalNotes?.includes("Source: contact"))
  })

  it("rejects unexpected fields (strict allowlisting)", () => {
    const res = validateLeadSubmission({ ...VALID_CONTACT, role: "admin" })
    assert.equal(res.ok, false)
    assert.equal(res.status, 400)
  })

  it("rejects invalid email and missing required fields", () => {
    const res = validateLeadSubmission({
      source: "contact",
      name: "",
      email: "not-an-email",
      company: "",
      turnstileToken: "",
    })
    assert.equal(res.ok, false)
    assert.equal(res.status, 422)
    assert.ok(res.fieldErrors?.name)
    assert.ok(res.fieldErrors?.email)
    assert.ok(res.fieldErrors?.company)
    assert.ok(res.fieldErrors?.turnstileToken)
  })

  it("rejects oversized text fields", () => {
    const res = validateLeadSubmission({
      ...VALID_CONTACT,
      notes: "a".repeat(2000),
    })
    assert.equal(res.ok, false)
    assert.equal(res.status, 422)
    assert.ok(res.fieldErrors?.notes)
  })

  it("requires software and missedLeads for intake source", () => {
    const res = validateLeadSubmission({
      source: "intake",
      name: "Alex Rivera",
      email: "alex@example.test",
      company: "Rivera Realty",
      turnstileToken: "tok-123",
    })
    assert.equal(res.ok, false)
    assert.ok(res.fieldErrors?.software)
    assert.ok(res.fieldErrors?.missedLeads)
  })

  it("flags honeypot field cleanly without error leakage", () => {
    const res = validateLeadSubmission({
      ...VALID_CONTACT,
      website: "https://spam.example",
    })
    assert.equal(res.ok, true)
    assert.equal(res.data.honeypotTriggered, true)
    assert.equal(res.data.email, "")
  })

  it("rejects non-object payloads", () => {
    assert.equal(validateLeadSubmission(null).ok, false)
    assert.equal(validateLeadSubmission([]).ok, false)
    assert.equal(validateLeadSubmission("hello").ok, false)
  })

  it("enforces request body size constant at 16 KB", () => {
    assert.equal(MAX_BODY_BYTES, 16_384)
  })
})

describe("Origin / CSRF check", () => {
  it("accepts matching configured origin and rejects foreign origins", () => {
    assert.equal(
      extractAllowedOriginCheck("https://www.zoltflow.com", "www.zoltflow.com", "https://www.zoltflow.com"),
      true
    )
    assert.equal(
      extractAllowedOriginCheck("https://evil.example", "www.zoltflow.com", "https://www.zoltflow.com"),
      false
    )
  })

  it("falls back to Host comparison when ALLOWED_ORIGINS is unset", () => {
    assert.equal(extractAllowedOriginCheck("https://localhost:3000", "localhost:3000", ""), true)
    assert.equal(extractAllowedOriginCheck("https://attacker.test", "localhost:3000", ""), false)
  })
})

describe("Cloudflare Turnstile verification", () => {
  it("fails closed when secret key is missing", async () => {
    const res = await verifyTurnstileToken({
      token: "tok",
      expectedAction: "contact",
      secretKey: "",
    })
    assert.equal(res.ok, false)
    assert.equal(res.reason, "not_configured")
  })

  it("accepts valid token matching hostname and action and returns SHA-256 hash", async () => {
    const res = await verifyTurnstileToken({
      token: "valid-token",
      expectedAction: "contact",
      secretKey: "test-secret",
      expectedHostnamesCsv: "www.zoltflow.com",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            success: true,
            hostname: "www.zoltflow.com",
            action: "contact",
          }),
          { status: 200 }
        ),
    })
    assert.equal(res.ok, true)
    assert.equal(res.tokenHash?.length, 64)
  })

  it("rejects hostname mismatch", async () => {
    const res = await verifyTurnstileToken({
      token: "valid-token",
      expectedAction: "contact",
      secretKey: "test-secret",
      expectedHostnamesCsv: "www.zoltflow.com",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            success: true,
            hostname: "other-site.test",
            action: "contact",
          }),
          { status: 200 }
        ),
    })
    assert.equal(res.ok, false)
    assert.equal(res.reason, "hostname_mismatch")
  })

  it("rejects action mismatch", async () => {
    const res = await verifyTurnstileToken({
      token: "valid-token",
      expectedAction: "intake",
      secretKey: "test-secret",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            success: true,
            hostname: "www.zoltflow.com",
            action: "contact",
          }),
          { status: 200 }
        ),
    })
    assert.equal(res.ok, false)
    assert.equal(res.reason, "action_mismatch")
  })

  it("rejects invalid/expired token", async () => {
    const res = await verifyTurnstileToken({
      token: "expired",
      expectedAction: "contact",
      secretKey: "test-secret",
      fetchImpl: async () =>
        new Response(
          JSON.stringify({ success: false, "error-codes": ["timeout-or-duplicate"] }),
          { status: 200 }
        ),
    })
    assert.equal(res.ok, false)
    assert.equal(res.reason, "invalid_token")
  })
})

describe("Estimator math integrity", () => {
  it("preserves monotonic ordering conservative < moderate < optimistic", () => {
    const inputs = {
      monthlyInquiries: 100,
      unansweredPct: 25,
      recoveryPct: 50,
      conversionPct: 4,
      avgCustomerValue: 8000,
      adminHoursPerMonth: 40,
      hourlyLaborCost: 50,
    }
    const c = calculateOpportunity(inputs, "conservative")
    const m = calculateOpportunity(inputs, "moderate")
    const o = calculateOpportunity(inputs, "optimistic")
    assert.ok(c.annualRevenueOpportunity < m.annualRevenueOpportunity)
    assert.ok(m.annualRevenueOpportunity < o.annualRevenueOpportunity)
    assert.ok(c.annualAdminCostSavings < m.annualAdminCostSavings)
    assert.ok(m.annualAdminCostSavings < o.annualAdminCostSavings)
  })
})

describe("Static source & bundle safety checks", () => {
  it("ensures no client component imports supabase-admin or uses SUPABASE_SERVICE_ROLE_KEY", () => {
    const files = ["components/contact-form.tsx", "components/intake-form.tsx", "components/turnstile-widget.tsx"]
    for (const file of files) {
      const content = readFileSync(file, "utf8")
      assert.equal(content.includes("supabase-admin"), false, `${file} must not import supabase-admin`)
      assert.equal(content.includes("SUPABASE_SERVICE_ROLE_KEY"), false, `${file} must not reference service role key`)
      assert.equal(content.includes("TURNSTILE_SECRET_KEY"), false, `${file} must not reference Turnstile secret`)
    }
  })

  it("ensures SQL migration enables RLS and revokes anon/authenticated access", () => {
    const sql = readFileSync("supabase/migrations/20261229_security_hardening.sql", "utf8")
    assert.ok(sql.includes("ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY"))
    assert.ok(sql.includes("REVOKE ALL PRIVILEGES ON TABLE public.leads FROM PUBLIC, anon, authenticated"))
    assert.ok(sql.includes("SECURITY DEFINER"))
    assert.ok(sql.includes("SET search_path = ''"))
    assert.ok(sql.includes("lead_rate_limits"))
    assert.ok(sql.includes("turnstile_token_replay"))
    assert.ok(sql.includes("lead_submissions_dedup"))
  })

  it("ensures no server secret identifier appears in built client static bundles (when built)", () => {
    const staticDir = ".next/static"
    if (!existsSync(staticDir)) return
    const walk = (dir) => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry)
        const st = statSync(full)
        if (st.isDirectory()) walk(full)
        else if (/\.(js|css|json)$/.test(entry)) {
          const text = readFileSync(full, "utf8")
          assert.equal(text.includes("SUPABASE_SERVICE_ROLE_KEY"), false, `Leak in ${full}`)
          assert.equal(text.includes("TURNSTILE_SECRET_KEY"), false, `Leak in ${full}`)
          assert.equal(text.includes("RATE_LIMIT_SALT"), false, `Leak in ${full}`)
        }
      }
    }
    walk(staticDir)
  })
})
