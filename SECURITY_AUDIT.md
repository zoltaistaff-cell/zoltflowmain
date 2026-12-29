# ZoltFlow Security Audit Status (Phase 2 Remediation)

**Branch:** `upgrade/multi-industry-repositioning`  
**Updated:** December 29, 2026  
**Scope:** Continuation of the December 29, 2026 defensive security review mapped to OWASP Top 10:2025 and OWASP ASVS 5.0.

> [!IMPORTANT]
> **Production Readiness Status:** **NOT YET PRODUCTION-READY.** While source-code vulnerabilities and all 32 production dependency advisories are remediated and tested locally, production readiness requires completing manual staging steps: applying the Supabase RLS migration, setting server-only secrets in Netlify, configuring Cloudflare Turnstile, and verifying live headers/RLS/ZAP in staging.

## Status Legend
- **Fixed in source code:** Remediated in this branch.
- **Verified through automated tests:** Covered by `pnpm test:security`, `pnpm typecheck`, `pnpm build`, or `pnpm audit --prod`.
- **Verified in staging:** Confirmed against a deployed staging URL (none yet; pending deploy).
- **Requires manual configuration:** Needs action in Supabase, Cloudflare, Netlify, or GitHub dashboards.
- **Unresolved:** Open gap requiring follow-up tooling or architectural decision.

## Finding Status Table

| ID | Original Finding | OWASP Mapping | Status | Evidence / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| SEC-01 | Missing HTTP Security Headers & `X-Powered-By` | A02 / ASVS V3 | **Fixed in source code** · **Verified in build** · **Requires staging check** | `next.config.mjs` sets CSP (tightened to drop `*.supabase.co`, add `challenges.cloudflare.com`), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS, COOP, `poweredByHeader: false`, and `productionBrowserSourceMaps: false`. Verify on Netlify staging (`SECURITY_DEPLOYMENT_CHECKLIST.md`). |
| SEC-02 | Unsafe placeholder Supabase fallback client | A02 / A10 | **Fixed in source code** · **Verified through automated tests** | Deleted browser client `lib/supabase.ts`. Replaced with server-only `lib/supabase-admin.ts` using `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` with explicit URL validation, `persistSession: false`, and 8s fetch timeout. |
| SEC-03 | Direct browser form writes & client-only abuse controls | A01 / A04 / A06 | **Fixed in source code** · **Verified through automated tests** · **Requires manual configuration** | Added server-side Next.js Route Handler `app/api/leads/route.ts` with strict JSON `Content-Type`, same-origin check, 16 KB streaming body cap, field allowlisting, length limits, honeypot, Turnstile Siteverify, and atomic RPC (`submit_lead_secure`) for durable rate limiting, replay prevention, and duplicate suppression. |
| SEC-04 | Unverified legal/security assertions | Transparency / ASVS V1 | **Fixed in source code** | `/privacy` and `/terms` describe actual website behavior without unverified encryption/OAuth claims. |
| SEC-05 | `dangerouslySetInnerHTML` JSON-LD review | A05 Injection | **Reviewed (Low Risk)** | Static compile-time data from `lib/content.ts` only; zero user input interpolated. |
| SEC-06 | Supabase RLS, grants & direct browser writes | A01 Broken Access Control | **Fixed in migration SQL** · **Requires manual configuration** | Created `supabase/migrations/20261229_security_hardening.sql` enabling RLS, revoking `PUBLIC`/`anon`/`authenticated` privileges, adding `NOT NULL`/`CHECK` constraints, and creating `submit_lead_secure`. **Must be applied & verified in staging then production.** |
| SEC-07 | Netlify header propagation | A02 | **Requires manual configuration / staging verification** | Verify `@netlify/plugin-nextjs` emits all `next.config.mjs` headers without duplicates on static, SSG, and `/api/leads` responses in staging. |
| SEC-08 | Dependency vulnerabilities (32 prod advisories) | A03 Supply Chain | **Fixed in source code** · **Verified through automated tests** | Upgraded `next` `15.5.18 -> 15.5.31`, `react` & `react-dom` `19.2.7 -> 19.2.9`, and added targeted transitive overrides in `pnpm-workspace.yaml` (`sharp`, `postcss`, `nanoid`, `browserslist`, `baseline-browser-mapping`, `source-map-js`, `semver`). `pnpm audit --prod` now reports **0 known vulnerabilities** (down from 3 critical, 14 high, 15 moderate). |
| SEC-09 | Privacy-sensitive input warning | A09 / ASVS V8 | **Fixed in source code** | Forms warn visitors not to submit financial records or regulated personal data; logs emit zero PII, IPs, emails, notes, or tokens. |
| SEC-10 | Console error payload leakage | A10 | **Fixed in source code** | Removed raw Supabase error logging from client forms and API responses. |
| SEC-11 | Turnstile bot/replay protection | A04 / Automated Abuse | **Fixed in source code** · **Verified through automated tests** · **Requires manual configuration** | Added `components/turnstile-widget.tsx`, `lib/turnstile.ts` (checks `success`, `hostname`, `action`, 5s timeout), and durable token-hash replay rejection in SQL RPC. Requires Cloudflare site/secret keys in env vars. |
| SEC-12 | CSP `'unsafe-inline'` in `script-src` | A02 / A05 | **Documented trade-off (Unresolved hardening option)** | Next.js 15 static prerendering (`SSG`) cannot inject per-request cryptographic nonces without converting all routes to `force-dynamic`, sacrificing CDN/static LCP performance. Current policy tightens `connect-src`/`frame-src`/`object-src`/`base-uri`/`form-action`/`frame-ancestors`. Test report-only nonce middleware only if compliance mandates removing `'unsafe-inline'`. |
| SEC-13 | External scanners (`osv-scanner`, `gitleaks`, `semgrep`, OWASP ZAP) | Verification | **Unresolved locally** · **CI configured for Gitleaks** | Tools are not installed on this workstation. Added `.github/workflows/security-ci.yml` running `pnpm audit --prod`, `typecheck`, `test:security`, `build`, bundle secret grep, and Gitleaks on PRs/pushes. Run `osv-scanner`, `semgrep`, and OWASP ZAP Baseline against staging manually or via CI. |

## Architecture Decision: Next.js Route Handler vs. Netlify Function
Selected **Next.js Route Handler (`app/api/leads/route.ts`, `runtime = 'nodejs'`)**:
- `@netlify/plugin-nextjs` automatically compiles and deploys Route Handlers as Netlify serverless functions.
- Shares TypeScript validation modules (`lib/lead-validation.ts`, `lib/turnstile.ts`, `lib/supabase-admin.ts`) directly with the app without a second build pipeline.
- Executes identically in `next dev`, `next start`, CI, and staging.

## Key Artifacts Added in Phase 2
- [app/api/leads/route.ts](./app/api/leads/route.ts): Hardened server-side submission endpoint.
- [lib/lead-validation.ts](./lib/lead-validation.ts): Strict allowlist schema validator, body-size constant, and origin check.
- [lib/turnstile.ts](./lib/turnstile.ts): Official Cloudflare Turnstile Siteverify client with hostname/action checks and SHA-256 hashing.
- [lib/supabase-admin.ts](./lib/supabase-admin.ts): Server-only Supabase client (`persistSession: false`, 8s timeout).
- [components/turnstile-widget.tsx](./components/turnstile-widget.tsx): Theme-aware, accessible Turnstile client widget.
- [supabase/migrations/20261229_security_hardening.sql](./supabase/migrations/20261229_security_hardening.sql): RLS lockdown, constraints, durable rate-limit/dedup/replay tables, and `submit_lead_secure` RPC.
- [tests/security-regression.test.mjs](./tests/security-regression.test.mjs): Automated regression tests (`pnpm test:security`).
- [.github/workflows/security-ci.yml](./.github/workflows/security-ci.yml): Repeatable CI security workflow.
- [.env.example](./.env.example): Env variable names and placeholders only.
- [SECURITY_DEPLOYMENT_CHECKLIST.md](./SECURITY_DEPLOYMENT_CHECKLIST.md): Exact manual staging/Supabase/Cloudflare/Netlify runbook.
