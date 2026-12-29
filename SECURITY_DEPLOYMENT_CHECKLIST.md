# ZoltFlow Security Deployment Checklist

Use this runbook to deploy and verify branch `upgrade/multi-industry-repositioning` in **staging first**, before promoting to production. Do not skip any item marked **Required**.

## 1. Environment Variables (Netlify & Local)

Set these variables separately for **Staging / Deploy Previews** and **Production** in Netlify (`Site configuration -> Environment variables`). Never commit real values and never expose server-only keys with a `NEXT_PUBLIC_` prefix.

| Variable | Scope | Where to Obtain / Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Client (Public) | Cloudflare Dashboard -> Turnstile -> Add Widget (use separate test/preview keys for staging if desired) |
| `TURNSTILE_SECRET_KEY` | **Server-only** | Cloudflare Dashboard -> Turnstile -> Secret Key |
| `TURNSTILE_EXPECTED_HOSTNAMES` | **Server-only** | Comma-separated hostnames, e.g. `www.zoltflow.com,zoltflow.com` (include preview hostname on staging) |
| `ALLOWED_ORIGINS` | **Server-only** | Comma-separated origins, e.g. `https://www.zoltflow.com,https://zoltflow.com` |
| `SUPABASE_URL` | **Server-only** | Supabase Dashboard -> Project Settings -> API -> Project URL (`https://<ref>.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | Supabase Dashboard -> Project Settings -> API -> `service_role` secret key (rotate immediately if ever exposed) |
| `RATE_LIMIT_SALT` | **Server-only** | Generate with `openssl rand -hex 32` (different value per environment) |

Remove legacy browser variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) from Netlify once the new `/api/leads` endpoint is deployed and verified.

## 2. Cloudflare Turnstile Setup (Required)

1. In Cloudflare Dashboard -> **Turnstile**, create a widget for ZoltFlow (`zoltflow.com`, `www.zoltflow.com`, plus your Netlify staging domain).
2. Choose **Managed** mode (recommended) to preserve user experience.
3. Verify the frontend passes `action: "contact"` on the main contact form and `action: "intake"` on `/apply`.
4. Confirm invalid, expired, and replayed tokens fail with HTTP `400` on `POST /api/leads` in staging.

## 3. Supabase Database Migration (Required)

1. **Back up** your `public.leads` table before applying any schema changes.
2. Open Supabase Dashboard -> **SQL Editor** on **staging** first (never run unverified migrations directly in production).
3. Run [supabase/migrations/20261229_security_hardening.sql](./supabase/migrations/20261229_security_hardening.sql).
4. Inspect existing rows for compatibility, then run the `VALIDATE CONSTRAINT` statements listed at the bottom of the SQL file.
5. Run the verification queries inside the migration file and confirm:
   - `relrowsecurity = true` on `leads`, `lead_rate_limits`, `lead_submissions_dedup`, and `turnstile_token_replay`.
   - `anon` and `authenticated` have **zero** privileges on all four tables and **cannot execute** `submit_lead_secure`.
   - `service_role` has `EXECUTE` on `submit_lead_secure`.
6. Review any other views, functions, or schemas exposed via PostgREST (`Settings -> API -> Exposed schemas`).
7. **After** the updated frontend using `/api/leads` is live and verified, confirm direct browser `POST https://<ref>.supabase.co/rest/v1/leads` with the anon key returns `401`/`403`.

### Rollback Plan
- Rollback SQL is documented at the bottom of `20261229_security_hardening.sql`.
- Do **not** re-grant `SELECT`, `UPDATE`, or `DELETE` to `anon`.

## 4. Netlify Staging Verification Checklist (Required)

Verify actual HTTP response headers (not just config files) against the staging URL with `curl -sI <url>`:

- [ ] **Static page (`/`)**: Returns `200`, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`. No `X-Powered-By`. No duplicate conflicting headers.
- [ ] **Industry SSG page (`/industries/wealth-management`)**: Same security headers present, `200`, unique canonical URL.
- [ ] **API endpoint (`GET /api/leads`)**: Returns `405` with `Allow: POST` and `Cache-Control: no-store`.
- [ ] **API validation (`POST /api/leads` with empty JSON)**: Returns `422` with safe field error messages (no stack trace or internal details).
- [ ] **API oversized payload (>16 KB)**: Returns `413`.
- [ ] **API foreign `Origin` header**: Returns `403`.
- [ ] **HTTPS & HSTS**: HTTP redirects permanently (`301`) to HTTPS; HSTS header present.
- [ ] **CSP Console Check**: Open staging in Chrome DevTools -> verify zero CSP violations across home, `/industries/*`, `/apply`, Turnstile widget, fonts, and Vercel Analytics.
- [ ] **Source-map check**: Request a `.js.map` file from `/_next/static/chunks/` and confirm `404` (`productionBrowserSourceMaps: false`).
- [ ] **Error handling**: Trigger a synthetic 404 route and verify no internal paths, env vars, or stack traces leak.
- [ ] **Browser bundle check**: Confirm `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`, and `RATE_LIMIT_SALT` do not appear anywhere in `/_next/static/`.

## 5. Post-Deploy Security Testing (Staging Only)

- [ ] Submit one synthetic lead through the main contact form and confirm: Turnstile verifies, row appears in `public.leads`, hash entries appear in `lead_rate_limits` / `lead_submissions_dedup` / `turnstile_token_replay`.
- [ ] Submit the same synthetic email + company again within 10 minutes -> expect `409 Conflict`.
- [ ] Submit 6 requests from the same test network within 15 minutes -> expect `429 Too Many Requests` with `Retry-After`.
- [ ] Run **OWASP ZAP Baseline** against the authorized **staging** URL only:
  ```bash
  docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t https://<staging-url>
  ```
- [ ] Run `pnpm audit --prod` in CI before merging to `main`.
- [ ] Install/run `gitleaks`, `osv-scanner`, and `semgrep` in CI or authorized local runner before production release.

## 6. Business Mailbox & Domain Hygiene

- Replace `zolt.ai.staff@gmail.com` in `lib/content.ts` once your domain mailbox (e.g., `hello@zoltflow.com`) is provisioned with SPF, DKIM, and DMARC.
- Only change the CTA label from `Request a Strategy Call` to `Book a Strategy Call` after connecting a working calendar booking flow.
