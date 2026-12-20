-- Campus slugs match src/data/campuses.ts. Status and role values match src/lib/applications/types.ts.

-- Portal accounts. Sign-in details (password, 2FA) are added when the portal is built.
CREATE TABLE staff_accounts (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email       text NOT NULL,
  full_name   text NOT NULL,
  role        text NOT NULL CHECK (role IN ('super-admin', 'campus-admin', 'admissions-officer')),
  campus_slug text,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  -- Only a super admin has no campus, and everyone else has exactly one.
  CHECK ((role = 'super-admin') = (campus_slug IS NULL))
);
CREATE UNIQUE INDEX staff_accounts_email ON staff_accounts (lower(email));

CREATE TABLE applications (
  id                 bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reference          text NOT NULL UNIQUE,
  session            text NOT NULL,
  status             text NOT NULL CHECK (status IN (
                       'draft', 'submitted', 'under-review', 'assessment-scheduled', 'waitlisted',
                       'accepted', 'enrolled', 'rejected', 'cancelled')),
  -- Decides who can see the application.
  campus_slug        text NOT NULL,
  duplicate_key      text NOT NULL,
  class_applied      text NOT NULL,
  program            text,
  residence          text NOT NULL,
  student_name       text NOT NULL,
  guardian_phone     text NOT NULL,
  student            jsonb NOT NULL,
  guardian           jsonb NOT NULL,
  previous_education jsonb,
  notes              text,
  submitted_at       timestamptz NOT NULL,
  updated_at         timestamptz NOT NULL DEFAULT now()
);

-- One active application per student and session, enforced even when two arrive together.
CREATE UNIQUE INDEX applications_one_active ON applications (session, duplicate_key)
  WHERE status NOT IN ('enrolled', 'rejected', 'cancelled');

-- The portal's lists: one campus, or all of them, newest first.
CREATE INDEX applications_by_campus ON applications (campus_slug, submitted_at DESC);
CREATE INDEX applications_by_date ON applications (submitted_at DESC);

-- Every status an application has had: who changed it and when.
CREATE TABLE application_events (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_id bigint NOT NULL REFERENCES applications (id),
  status         text NOT NULL,
  -- Empty when the family did it on the website.
  staff_id       bigint REFERENCES staff_accounts (id),
  note           text,
  created_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX application_events_by_application ON application_events (application_id, created_at);

-- Counts recent lookups per visitor (a hash, not the address), to stop guessing.
CREATE TABLE rate_limits (
  key       text PRIMARY KEY,
  hits      integer NOT NULL,
  resets_at timestamptz NOT NULL
);
