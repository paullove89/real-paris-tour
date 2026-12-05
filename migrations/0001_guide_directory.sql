-- Additive, limited directory storage. Does not create staff accounts.
CREATE TABLE IF NOT EXISTS guide_directory_profiles (
  id TEXT PRIMARY KEY NOT NULL,
  management_hash TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  languages TEXT NOT NULL,
  bio TEXT NOT NULL,
  guiding_license TEXT NOT NULL CHECK (guiding_license IN ('yes', 'no', 'pending')),
  tour_interests TEXT NOT NULL CHECK (json_valid(tour_interests)),
  consent_version TEXT,
  consent_at INTEGER,
  created_at INTEGER NOT NULL,
  approved_at INTEGER,
  CHECK ((consent_version IS NULL) = (consent_at IS NULL))
);
CREATE INDEX IF NOT EXISTS guide_directory_public
ON guide_directory_profiles (display_name, id)
WHERE approved_at IS NOT NULL AND consent_at IS NOT NULL;
CREATE TABLE IF NOT EXISTS guide_directory_request_limits (
  bucket TEXT PRIMARY KEY NOT NULL,
  expires_at INTEGER NOT NULL,
  count INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS guide_directory_limit_expiry
ON guide_directory_request_limits (expires_at);
