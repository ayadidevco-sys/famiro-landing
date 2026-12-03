-- Famiro web database schema (Cloudflare D1 / SQLite).
-- Apply locally with:
--   npx wrangler d1 execute famiro-web-db --local --file=./migrations/0001_init.sql

CREATE TABLE IF NOT EXISTS waitlist_leads (
  id TEXT PRIMARY KEY,
  email_normalized TEXT NOT NULL UNIQUE CHECK (length(email_normalized) <= 254),
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('fr', 'en', 'es', 'pt', 'it', 'de')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_waitlist_leads_created_at
  ON waitlist_leads (created_at);

CREATE TABLE IF NOT EXISTS deletion_requests (
  id TEXT PRIMARY KEY,
  email_normalized TEXT NOT NULL CHECK (length(email_normalized) <= 254),
  family_name TEXT CHECK (family_name IS NULL OR length(family_name) <= 120),
  role TEXT CHECK (role IS NULL OR role IN ('PARENT', 'CHILD')),
  confirmed_permanent INTEGER NOT NULL CHECK (confirmed_permanent = 1),
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('fr', 'en', 'es', 'pt', 'it', 'de')),
  status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION'
    CHECK (status IN ('PENDING_VERIFICATION', 'VERIFIED', 'COMPLETED', 'REJECTED')),
  sla_due_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_deletion_requests_email
  ON deletion_requests (email_normalized);

CREATE INDEX IF NOT EXISTS idx_deletion_requests_status
  ON deletion_requests (status, sla_due_at);
