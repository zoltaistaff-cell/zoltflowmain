-- =============================================================================
-- ZoltFlow Phase 2 Security Hardening Migration
-- File: supabase/migrations/20261229_security_hardening.sql
-- DO NOT RUN AGAINST PRODUCTION WITHOUT STAGING VERIFICATION & APPROVAL.
--
-- Purpose:
--   1. Preserve the existing `public.leads` schema while enforcing strict
--      NOT NULL and CHECK constraints.
--   2. Enable Row-Level Security (RLS) on `public.leads` and revoke all direct
--      browser (`anon`, `authenticated`, `PUBLIC`) read/write privileges.
--   3. Create server-only durable tables for:
--        - hashed IP sliding-window rate limiting (`public.lead_rate_limits`)
--        - duplicate-submission suppression (`public.lead_submissions_dedup`)
--        - Turnstile token replay protection (`public.turnstile_token_replay`)
--   4. Create an atomic `SECURITY DEFINER` RPC (`public.submit_lead_secure`)
--      executable exclusively by `service_role`.
--
-- Rollback instructions are included at the bottom of this file.
-- =============================================================================

BEGIN;

-- 1. Harden `public.leads` table (preserves existing columns)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Drop any legacy permissive policies on `public.leads`
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'leads'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.leads', pol.policyname);
  END LOOP;
END $$;

-- Revoke all direct privileges from PUBLIC, anon, and authenticated roles
REVOKE ALL PRIVILEGES ON TABLE public.leads FROM PUBLIC, anon, authenticated;

-- Grant minimum required privileges strictly to service_role
GRANT INSERT, SELECT ON TABLE public.leads TO service_role;

-- Enforce NOT NULL & length/format constraints safely (NOT VALID first if
-- legacy rows exist; validate after confirming existing rows comply)
ALTER TABLE public.leads
  ALTER COLUMN name SET NOT NULL,
  ALTER COLUMN email SET NOT NULL,
  ALTER COLUMN practice_name SET NOT NULL;

ALTER TABLE public.leads
  DROP CONSTRAINT IF EXISTS leads_name_len_chk,
  DROP CONSTRAINT IF EXISTS leads_email_len_chk,
  DROP CONSTRAINT IF EXISTS leads_email_format_chk,
  DROP CONSTRAINT IF EXISTS leads_practice_name_len_chk,
  DROP CONSTRAINT IF EXISTS leads_software_len_chk,
  DROP CONSTRAINT IF EXISTS leads_notes_len_chk;

ALTER TABLE public.leads
  ADD CONSTRAINT leads_name_len_chk
    CHECK (char_length(btrim(name)) BETWEEN 1 AND 120) NOT VALID,
  ADD CONSTRAINT leads_email_len_chk
    CHECK (char_length(btrim(email)) BETWEEN 3 AND 160) NOT VALID,
  ADD CONSTRAINT leads_email_format_chk
    CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$') NOT VALID,
  ADD CONSTRAINT leads_practice_name_len_chk
    CHECK (char_length(btrim(practice_name)) BETWEEN 1 AND 160) NOT VALID,
  ADD CONSTRAINT leads_software_len_chk
    CHECK (practice_management_software IS NULL OR char_length(practice_management_software) <= 120) NOT VALID,
  ADD CONSTRAINT leads_notes_len_chk
    CHECK (additional_notes IS NULL OR char_length(additional_notes) <= 1800) NOT VALID;

-- Explicit deny-all posture for anon/authenticated (with RLS enabled and zero
-- policies, Postgres denies all rows; service_role bypasses RLS or matches below)

-- 2. Server-only durable rate-limiting table (stores SHA-256 IP hashes only)
CREATE TABLE IF NOT EXISTS public.lead_rate_limits (
  ip_hash text NOT NULL,
  window_start timestamptz NOT NULL,
  hit_count integer NOT NULL DEFAULT 1 CHECK (hit_count >= 1),
  PRIMARY KEY (ip_hash, window_start)
);

ALTER TABLE public.lead_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.lead_rate_limits FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.lead_rate_limits TO service_role;

CREATE INDEX IF NOT EXISTS idx_lead_rate_limits_window
  ON public.lead_rate_limits (window_start);

-- 3. Server-only duplicate-submission suppression table (hashes only)
CREATE TABLE IF NOT EXISTS public.lead_submissions_dedup (
  dedup_hash text PRIMARY KEY,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.lead_submissions_dedup ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.lead_submissions_dedup FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.lead_submissions_dedup TO service_role;

CREATE INDEX IF NOT EXISTS idx_lead_submissions_dedup_ts
  ON public.lead_submissions_dedup (submitted_at);

-- 4. Server-only Turnstile token replay prevention table (SHA-256 hashes only)
CREATE TABLE IF NOT EXISTS public.turnstile_token_replay (
  token_hash text PRIMARY KEY,
  seen_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.turnstile_token_replay ENABLE ROW LEVEL SECURITY;
REVOKE ALL PRIVILEGES ON TABLE public.turnstile_token_replay FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, DELETE ON TABLE public.turnstile_token_replay TO service_role;

CREATE INDEX IF NOT EXISTS idx_turnstile_token_replay_ts
  ON public.turnstile_token_replay (seen_at);

-- 5. Atomic server-side submission RPC
--    - Rate limit: max 5 submissions per 15-minute window per hashed IP
--    - Replay protection: rejects previously used Turnstile token hashes (24h window)
--    - Duplicate protection: suppresses identical email+company hash within 10 minutes
CREATE OR REPLACE FUNCTION public.submit_lead_secure(
  p_name text,
  p_email text,
  p_practice_name text,
  p_practice_management_software text,
  p_additional_notes text,
  p_ip_hash text,
  p_dedup_hash text,
  p_token_hash text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_now timestamptz := now();
  v_window timestamptz := date_trunc('minute', v_now) - make_interval(mins => EXTRACT(minute FROM v_now)::int % 15);
  v_hits integer;
  v_existing_dedup timestamptz;
BEGIN
  -- Validate required hash inputs
  IF p_ip_hash IS NULL OR char_length(p_ip_hash) <> 64
     OR p_dedup_hash IS NULL OR char_length(p_dedup_hash) <> 64
     OR p_token_hash IS NULL OR char_length(p_token_hash) <> 64 THEN
    RETURN jsonb_build_object('status', 'invalid_hash');
  END IF;

  -- Opportunistic cleanup of expired operational metadata (keeps tables small)
  DELETE FROM public.lead_rate_limits WHERE window_start < v_now - interval '2 hours';
  DELETE FROM public.lead_submissions_dedup WHERE submitted_at < v_now - interval '1 hour';
  DELETE FROM public.turnstile_token_replay WHERE seen_at < v_now - interval '24 hours';

  -- Enforce durable rate limit (max 5 requests per 15-min bucket per hashed IP)
  INSERT INTO public.lead_rate_limits (ip_hash, window_start, hit_count)
  VALUES (p_ip_hash, v_window, 1)
  ON CONFLICT (ip_hash, window_start)
  DO UPDATE SET hit_count = public.lead_rate_limits.hit_count + 1
  RETURNING hit_count INTO v_hits;

  IF v_hits > 5 THEN
    RETURN jsonb_build_object('status', 'rate_limited');
  END IF;

  -- Enforce Turnstile token replay protection
  BEGIN
    INSERT INTO public.turnstile_token_replay (token_hash, seen_at)
    VALUES (p_token_hash, v_now);
  EXCEPTION WHEN unique_violation THEN
    RETURN jsonb_build_object('status', 'token_replayed');
  END;

  -- Enforce durable duplicate suppression (10-minute cooldown)
  SELECT submitted_at INTO v_existing_dedup
  FROM public.lead_submissions_dedup
  WHERE dedup_hash = p_dedup_hash;

  IF v_existing_dedup IS NOT NULL AND v_existing_dedup > v_now - interval '10 minutes' THEN
    RETURN jsonb_build_object('status', 'duplicate');
  END IF;

  INSERT INTO public.lead_submissions_dedup (dedup_hash, submitted_at)
  VALUES (p_dedup_hash, v_now)
  ON CONFLICT (dedup_hash)
  DO UPDATE SET submitted_at = EXCLUDED.submitted_at;

  -- Insert validated lead record
  INSERT INTO public.leads (
    name,
    email,
    practice_name,
    practice_management_software,
    additional_notes
  ) VALUES (
    btrim(p_name),
    lower(btrim(p_email)),
    btrim(p_practice_name),
    NULLIF(btrim(COALESCE(p_practice_management_software, '')), ''),
    NULLIF(btrim(COALESCE(p_additional_notes, '')), '')
  );

  RETURN jsonb_build_object('status', 'ok');
END;
$$;

-- Lock down RPC execution strictly to service_role
REVOKE ALL ON FUNCTION public.submit_lead_secure(text, text, text, text, text, text, text, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_lead_secure(text, text, text, text, text, text, text, text)
  TO service_role;

COMMIT;

-- =============================================================================
-- POST-MIGRATION VALIDATION (run manually after inspecting existing rows):
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_name_len_chk;
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_email_len_chk;
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_email_format_chk;
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_practice_name_len_chk;
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_software_len_chk;
--   ALTER TABLE public.leads VALIDATE CONSTRAINT leads_notes_len_chk;
--
-- VERIFICATION QUERIES:
--   SELECT relname, relrowsecurity FROM pg_class
--    WHERE relname IN ('leads','lead_rate_limits','lead_submissions_dedup','turnstile_token_replay');
--   SELECT grantee, table_name, privilege_type
--     FROM information_schema.role_table_grants
--    WHERE table_schema = 'public'
--      AND table_name IN ('leads','lead_rate_limits','lead_submissions_dedup','turnstile_token_replay')
--    ORDER BY table_name, grantee;
--   SELECT policyname, cmd, roles FROM pg_policies WHERE schemaname = 'public';
--
-- ROLLBACK (emergency only):
--   DROP FUNCTION IF EXISTS public.submit_lead_secure(text, text, text, text, text, text, text, text);
--   DROP TABLE IF EXISTS public.turnstile_token_replay;
--   DROP TABLE IF EXISTS public.lead_submissions_dedup;
--   DROP TABLE IF EXISTS public.lead_rate_limits;
--   -- Do NOT re-grant SELECT/UPDATE/DELETE to anon. Only re-enable direct INSERT
--   -- temporarily if rolling back the frontend before /api/leads is live.
-- =============================================================================
