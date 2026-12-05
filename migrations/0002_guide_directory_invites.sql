-- Additive, applied once after 0001. Existing profiles are not changed.
CREATE TABLE guide_directory_invites (
  invite_hash TEXT PRIMARY KEY NOT NULL CHECK (length(invite_hash) = 64),
  intended_email TEXT,
  expires_at INTEGER NOT NULL,
  consumed_at INTEGER,
  revoked_at INTEGER,
  CHECK (intended_email IS NOT NULL OR consumed_at IS NOT NULL OR revoked_at IS NOT NULL)
);
CREATE INDEX guide_directory_invite_expiry ON guide_directory_invites (expires_at);
ALTER TABLE guide_directory_profiles ADD COLUMN invite_hash TEXT;
CREATE UNIQUE INDEX guide_directory_profile_invite ON guide_directory_profiles (invite_hash)
WHERE invite_hash IS NOT NULL;

CREATE TRIGGER guide_directory_require_invite
BEFORE INSERT ON guide_directory_profiles
WHEN NEW.invite_hash IS NULL OR NOT EXISTS (
  SELECT 1 FROM guide_directory_invites
  WHERE invite_hash = NEW.invite_hash AND intended_email = lower(NEW.contact_email)
    AND expires_at > unixepoch() AND consumed_at IS NULL AND revoked_at IS NULL
)
BEGIN
  SELECT RAISE(ABORT, 'guide invitation required');
END;

CREATE TRIGGER guide_directory_consume_invite
AFTER INSERT ON guide_directory_profiles
BEGIN
  UPDATE guide_directory_invites SET consumed_at = unixepoch(), intended_email = NULL
  WHERE invite_hash = NEW.invite_hash;
END;
