-- Empty until the person opens their link and chooses a password.
ALTER TABLE staff_accounts
  ADD COLUMN password_hash text,
  ADD COLUMN last_login_at timestamptz;

-- Only hashes of session and link tokens are stored, so a leaked copy can't be used to sign in.
CREATE TABLE staff_sessions (
  token_hash text PRIMARY KEY,
  staff_id   bigint NOT NULL REFERENCES staff_accounts (id),
  expires_at timestamptz NOT NULL
);
CREATE INDEX staff_sessions_by_staff ON staff_sessions (staff_id);

-- One-time links for choosing a password: new accounts and forgotten passwords.
CREATE TABLE staff_password_links (
  token_hash text PRIMARY KEY,
  staff_id   bigint NOT NULL REFERENCES staff_accounts (id),
  expires_at timestamptz NOT NULL
);
CREATE INDEX staff_password_links_by_staff ON staff_password_links (staff_id);

-- What staff told the family with the latest status (shown on /track), and with each change.
-- application_events.note stays internal to staff.
ALTER TABLE applications ADD COLUMN status_message text;
ALTER TABLE application_events ADD COLUMN message text;
