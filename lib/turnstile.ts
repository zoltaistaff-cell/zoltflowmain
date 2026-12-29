import { createHash } from "node:crypto"

export const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify"

export interface TurnstileCheckResult {
  ok: boolean
  reason?:
    | "not_configured"
    | "missing_token"
    | "invalid_token"
    | "hostname_mismatch"
    | "action_mismatch"
    | "upstream_error"
  errorCodes?: string[]
  tokenHash?: string
}

interface SiteverifyResponse {
  success?: boolean
  hostname?: string
  action?: string
  "error-codes"?: string[]
}

export function hashTurnstileToken(token: string): string {
  return createHash("sha256").update(token).digest("hex")
}

export async function verifyTurnstileToken(params: {
  token: string
  expectedAction: string
  remoteIp?: string
  secretKey?: string
  expectedHostnamesCsv?: string
  timeoutMs?: number
  fetchImpl?: typeof fetch
}): Promise<TurnstileCheckResult> {
  const secretKey = (params.secretKey ?? process.env.TURNSTILE_SECRET_KEY ?? "").trim()
  if (!secretKey) {
    return { ok: false, reason: "not_configured" }
  }

  const token = params.token.trim()
  if (!token) {
    return { ok: false, reason: "missing_token" }
  }

  const body = new URLSearchParams()
  body.set("secret", secretKey)
  body.set("response", token)
  if (params.remoteIp) {
    body.set("remoteip", params.remoteIp)
  }

  const fetchFn = params.fetchImpl ?? fetch
  const timeoutMs = params.timeoutMs ?? 5000

  let data: SiteverifyResponse
  try {
    const response = await fetchFn(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    })

    if (!response.ok) {
      return { ok: false, reason: "upstream_error" }
    }
    data = (await response.json()) as SiteverifyResponse
  } catch {
    return { ok: false, reason: "upstream_error" }
  }

  if (data.success !== true) {
    return {
      ok: false,
      reason: "invalid_token",
      errorCodes: Array.isArray(data["error-codes"]) ? data["error-codes"] : [],
    }
  }

  const expectedHosts = (
    params.expectedHostnamesCsv ??
    process.env.TURNSTILE_EXPECTED_HOSTNAMES ??
    ""
  )
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean)

  if (expectedHosts.length > 0) {
    const returnedHost = (data.hostname ?? "").trim().toLowerCase()
    if (!returnedHost || !expectedHosts.includes(returnedHost)) {
      return { ok: false, reason: "hostname_mismatch" }
    }
  }

  if (params.expectedAction) {
    const returnedAction = (data.action ?? "").trim()
    if (returnedAction && returnedAction !== params.expectedAction) {
      return { ok: false, reason: "action_mismatch" }
    }
  }

  return {
    ok: true,
    tokenHash: hashTurnstileToken(token),
  }
}
