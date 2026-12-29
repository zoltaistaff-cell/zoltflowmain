import { createClient, type SupabaseClient } from "@supabase/supabase-js"

/**
 * Server-only Supabase client.
 * NEVER import this module into any Client Component.
 * Uses server-only env vars (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).
 */
export function isServerSupabaseConfigured(): boolean {
  const url = (process.env.SUPABASE_URL ?? "").trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim()
  if (!url || !key) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === "https:" && !parsed.hostname.includes("placeholder")
  } catch {
    return false
  }
}

export function createServerSupabaseClient(): SupabaseClient | null {
  if (!isServerSupabaseConfigured()) return null

  const url = (process.env.SUPABASE_URL ?? "").trim()
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim()

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          signal: init?.signal ?? AbortSignal.timeout(8000),
        }),
    },
  })
}
