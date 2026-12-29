import { createHash } from "node:crypto"
import { NextResponse } from "next/server"
import {
  extractAllowedOriginCheck,
  MAX_BODY_BYTES,
  validateLeadSubmission,
} from "@/lib/lead-validation"
import { verifyTurnstileToken } from "@/lib/turnstile"
import { createServerSupabaseClient } from "@/lib/supabase-admin"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const JSON_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
}

function logSecurityEvent(event: string, meta: Record<string, string | number>) {
  // Privacy-conscious structured log: never logs PII, raw IPs, emails, notes, or tokens.
  console.info(JSON.stringify({ ts: new Date().toISOString(), scope: "api.leads", event, ...meta }))
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex")
}

function getClientIp(request: Request): string {
  // Prefer Netlify's authenticated client IP header when deployed on Netlify.
  const netlifyIp = request.headers.get("x-nf-client-connection-ip")?.trim()
  if (netlifyIp) return netlifyIp

  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }

  return "unknown"
}

async function readBoundedJsonBody(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; data: unknown } | { ok: false; status: 400 | 413; error: string }> {
  const declaredLen = request.headers.get("content-length")
  if (declaredLen !== null) {
    const parsedLen = Number(declaredLen)
    if (!Number.isFinite(parsedLen) || parsedLen > maxBytes) {
      return { ok: false, status: 413, error: "Request payload is too large." }
    }
  }

  const reader = request.body?.getReader()
  if (!reader) {
    return { ok: false, status: 400, error: "Missing request body." }
  }

  const chunks: Uint8Array[] = []
  let total = 0

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (!value) continue
    total += value.byteLength
    if (total > maxBytes) {
      await reader.cancel().catch(() => {})
      return { ok: false, status: 413, error: "Request payload is too large." }
    }
    chunks.push(value)
  }

  const combined = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    combined.set(chunk, offset)
    offset += chunk.byteLength
  }

  const text = new TextDecoder("utf-8", { fatal: false }).decode(combined)
  if (!text.trim()) {
    return { ok: false, status: 400, error: "Request body is empty." }
  }

  try {
    return { ok: true, data: JSON.parse(text) as unknown }
  } catch {
    return { ok: false, status: 400, error: "Malformed JSON request body." }
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? ""
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415, headers: JSON_HEADERS }
    )
  }

  const originAllowed = extractAllowedOriginCheck(
    request.headers.get("origin"),
    request.headers.get("host"),
    process.env.ALLOWED_ORIGINS
  )
  if (!originAllowed) {
    logSecurityEvent("origin_rejected", {})
    return NextResponse.json(
      { ok: false, error: "Cross-origin requests are not allowed." },
      { status: 403, headers: JSON_HEADERS }
    )
  }

  const bodyResult = await readBoundedJsonBody(request, MAX_BODY_BYTES)
  if (!bodyResult.ok) {
    logSecurityEvent("body_rejected", { status: bodyResult.status })
    return NextResponse.json(
      { ok: false, error: bodyResult.error },
      { status: bodyResult.status, headers: JSON_HEADERS }
    )
  }

  const validation = validateLeadSubmission(bodyResult.data)
  if (!validation.ok) {
    logSecurityEvent("validation_failed", { status: validation.status })
    return NextResponse.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: validation.status, headers: JSON_HEADERS }
    )
  }

  const payload = validation.data
  if (payload.honeypotTriggered) {
    logSecurityEvent("honeypot_dropped", { source: payload.source })
    return NextResponse.json({ ok: true }, { status: 200, headers: JSON_HEADERS })
  }

  const clientIp = getClientIp(request)
  const ipSalt = process.env.RATE_LIMIT_SALT ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
  const ipHash = sha256(`${ipSalt}:${clientIp}`)
  const dedupHash = sha256(`${ipSalt}:${payload.email}|${payload.company.toLowerCase()}`)

  // Verify Cloudflare Turnstile token server-side before any database write
  const turnstileResult = await verifyTurnstileToken({
    token: payload.turnstileToken,
    expectedAction: payload.source,
    remoteIp: clientIp !== "unknown" ? clientIp : undefined,
  })

  if (!turnstileResult.ok || !turnstileResult.tokenHash) {
    logSecurityEvent("turnstile_rejected", {
      source: payload.source,
      reason: turnstileResult.reason ?? "unknown",
    })
    const status =
      turnstileResult.reason === "not_configured" ||
      turnstileResult.reason === "upstream_error"
        ? 503
        : 400
    return NextResponse.json(
      {
        ok: false,
        error:
          status === 503
            ? "Verification service is temporarily unavailable. Please try again shortly or email us directly."
            : "Verification check failed or expired. Please complete the check and try again.",
      },
      { status, headers: JSON_HEADERS }
    )
  }

  const supabase = createServerSupabaseClient()
  if (!supabase) {
    logSecurityEvent("supabase_not_configured", { source: payload.source })
    return NextResponse.json(
      {
        ok: false,
        error: "Submissions are temporarily unavailable. Please email us directly.",
      },
      { status: 503, headers: JSON_HEADERS }
    )
  }

  // Atomic durable rate limit + replay check + dedup + insert via SECURITY DEFINER RPC
  const { data: rpcResult, error: rpcError } = await supabase.rpc("submit_lead_secure", {
    p_name: payload.name,
    p_email: payload.email,
    p_practice_name: payload.company,
    p_practice_management_software: payload.software,
    p_additional_notes: payload.additionalNotes,
    p_ip_hash: ipHash,
    p_dedup_hash: dedupHash,
    p_token_hash: turnstileResult.tokenHash,
  })

  if (rpcError) {
    logSecurityEvent("db_rpc_error", { source: payload.source })
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try again later or email us directly.",
      },
      { status: 500, headers: JSON_HEADERS }
    )
  }

  const statusCode =
    typeof rpcResult === "object" && rpcResult !== null && "status" in rpcResult
      ? String((rpcResult as { status: unknown }).status)
      : "error"

  if (statusCode === "rate_limited") {
    logSecurityEvent("rate_limited", { source: payload.source, ipHashPrefix: ipHash.slice(0, 8) })
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests from your network. Please wait a few minutes and try again.",
      },
      { status: 429, headers: { ...JSON_HEADERS, "Retry-After": "900" } }
    )
  }

  if (statusCode === "token_replayed") {
    logSecurityEvent("turnstile_replayed", { source: payload.source })
    return NextResponse.json(
      {
        ok: false,
        error: "Verification token was already used. Please complete a fresh check.",
      },
      { status: 400, headers: JSON_HEADERS }
    )
  }

  if (statusCode === "duplicate") {
    logSecurityEvent("duplicate_suppressed", { source: payload.source })
    return NextResponse.json(
      {
        ok: false,
        error: "A matching request was already received recently. Please allow time for our reply.",
      },
      { status: 409, headers: JSON_HEADERS }
    )
  }

  if (statusCode !== "ok") {
    logSecurityEvent("db_rpc_unexpected_status", { source: payload.source })
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to save your request right now. Please email us directly.",
      },
      { status: 500, headers: JSON_HEADERS }
    )
  }

  logSecurityEvent("lead_created", { source: payload.source })
  return NextResponse.json({ ok: true }, { status: 201, headers: JSON_HEADERS })
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed." },
    { status: 405, headers: { ...JSON_HEADERS, Allow: "POST" } }
  )
}
