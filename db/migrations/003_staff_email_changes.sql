-- A staff member asking for a different sign-in email. Someone who manages them decides.
CREATE TABLE staff_email_requests (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  staff_id   bigint NOT NULL REFERENCES staff_accounts (id),
  new_email  text NOT NULL,
  reason     text,
  status     text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  decided_by bigint REFERENCES staff_accounts (id),
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX staff_email_requests_one_pending ON staff_email_requests (staff_id)
  WHERE status = 'pending';

-- Sent to the new address: the email changes only when its owner confirms. One per person.
CREATE TABLE staff_email_links (
  staff_id   bigint PRIMARY KEY REFERENCES staff_accounts (id),
  token_hash text NOT NULL UNIQUE,
  new_email  text NOT NULL,
  expires_at timestamptz NOT NULL
);
