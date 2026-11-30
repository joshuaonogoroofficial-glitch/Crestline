/*
# Create quote_requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key)
  - `request_type` (text, not null) — 'quick_quote' from the hero card or 'inspection' from the scheduler
  - `zip_code` (text) — 5-digit zip from the hero quote card
  - `phone` (text, not null) — homeowner contact number
  - `service` (text) — selected service for quick quotes
  - `preferred_slot` (text) — selected day/time slot for inspections
  - `created_at` (timestamp)

2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT only to `anon` + `authenticated` (public lead form, no sign-in).
- Allow anon + authenticated INSERT because leads are intentionally accepted from the public site.
- No SELECT grant: leads are write-only from the browser.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_type text NOT NULL CHECK (request_type IN ('quick_quote', 'inspection')),
  zip_code text,
  phone text NOT NULL,
  service text,
  preferred_slot text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;

DROP POLICY IF EXISTS "public_can_submit_quote_requests" ON quote_requests;
CREATE POLICY "public_can_submit_quote_requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
