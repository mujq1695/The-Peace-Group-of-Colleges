# Staff / Admissions Portal System — Future Phase Plan

Status: **in progress.** The public V1 application form (`/apply`) is built (2026-12-18); it sends email and, since 2026-12-20, saves to Postgres, with a public "Track My Application" page (`/track`). The first version of the staff portal (`/portal`) is built too; see "What the portal already does". See "What the form already provides" below. The rest is planning. This is Phase 2 of the project, scheduled after the current static site is finalized, committed, and pushed. Captured here so nothing discussed gets lost before we get to it. Update this doc as the plan evolves; don't let it go stale in someone's memory instead.

## Why this is a separate phase, not an extension
The current site (`docs/architecture.md`) is explicitly static/backend-free — no database, no auth, no persistence. Everything below requires a real backend: a database, authentication, file storage (for document uploads), and transactional email/SMS providers. When we start this, it gets its own architecture doc rather than retrofitting the brochure site's.

## Core flow (as specified)
1. Each campus has its own staff account.
2. A **Super Admin** role can see applications across **all** campuses; campus staff see only their own campus's applications.
3. Students apply via a **custom application form** (replacing the current generic Google Form used for all campuses).
   - **V1 (build first, simple)**: basic personal info, last education completed, campus selected from a dropdown, and whatever else is standard/required for school/college registration.
   - **V2 (later)**: document uploads — report cards, birth certificate, photos, etc. (similar to international college application document requirements).
4. Flow: student clicks "Apply to This Campus" on a campus page → the application form opens, tied to that specific campus (and that campus's notification email).
5. On submission:
   - The application record is saved and visible **only** to that campus's staff account (plus Super Admin, who sees everything).
   - A notification email is sent to the relevant campus's email address.
6. Staff can, from the portal:
   - View the full application.
   - Accept or reject it.
   - Manually contact the student/parent using the contact details they submitted.
   - Change the application's status.
7. On status change:
   - An email is sent to the student's/parent's email.
   - If a free/affordable SMS service is available, an SMS alert also goes to the phone number given in the application.

## What the form already provides (built 2026-12-18)
- `ApplicationRecord` in `src/lib/applications/types.ts` is the shape to store. It carries `reference`, `session`, `status`, `submittedAt`, `campusSlug` (who may see it, who gets notified) and `duplicateKey` (phone + name + date of birth).
- `ApplicationStatus` lists the full workflow below, plus Cancelled. The form only creates `submitted`.
- `src/lib/applications/deliver.ts` emails the campus and the family, and is the single place to add the duplicate check and database save. If the campus email can't be sent, the family is told to call instead, so nothing is lost silently.
- **Database** (`db/migrations/001_applications.sql`): `applications`, `application_events` (status history: who and when), `staff_accounts` (role and campus; sign-in columns come with the portal) and `rate_limits`.
- **Who sees what:** `listApplications(viewer)` in `src/lib/applications/store.ts` gives campus staff only their own campus, whatever they ask for, and a super admin everything. Every staff query must take a `StaffViewer` built from the signed-in account, never from the browser's request.
- **Duplicates:** the database allows one active application per student per session.
- **Tracking and cancelling** (`/track`): reference + mobile number, limited to 30 lookups per visitor in 15 minutes. Cancelling emails the campus.
- **When the portal changes a status**, update `applications` and add an `application_events` row in one transaction; `/track` shows it straight away. Texts for families are in `src/data/applicationStatus.ts`.
- For now an application is saved only if the campus email is sent, because email is the only way staff hear of it. Once staff use the portal, save first and treat the email as a notification (`deliver.ts`).
- Guardian email is optional on the form because many families don't use one; those families can only get status updates by phone/SMS/WhatsApp.

## What the portal already does (built 2026-12-20)
- **Sign in** at `/portal/login`. Sessions last 12 hours and are checked against the database on every request, so suspending someone signs them out at once. Passwords are hashed with scrypt; only hashes of session and link tokens are stored.
- **Applications**: search, status filters, full details, call/WhatsApp/email buttons, history. Campus staff see only their campus; a super admin sees all and can filter by campus.
- **Status changes**: an optional message to the family (emailed, and shown on `/track`) and an optional internal note. If someone else changed it first, the save is refused. A cancelled application can't be reopened.
- **Staff accounts** at `/portal/staff`: a super admin manages everyone, a campus admin only the admissions officers of their campus. New people get an emailed link to choose a password (3 days); forgotten passwords use the same kind of link (1 hour).
- **Editing accounts** (2026-12-21): a super admin edits anyone's name, role, campus and email; a campus admin edits the name and email of their officers. Nobody changes their own role or campus.
- **My account** (`/portal/account`): everyone changes their own name and password. A new email is a request, approved or rejected on `/portal/staff` by whoever manages that person (their campus admin or a super admin). Super admins skip the approval.
- **A new email always has to be confirmed** from that inbox (`/portal/confirm-email`, 3 days) before it works, and the old address is told. Only an account whose owner has not chosen a password yet changes straight away, with a new invitation.
- **Reports** (`/portal/reports`, 2026-12-21): totals, applications over time, by status, by class and, for a super admin, by campus. For one session; campus staff see only their campus.
- **Excel and CSV download** on the applications list and the reports page (`/portal/export`): every detail of the applications that match the filters, up to 5,000. Only super admins and campus admins, because the file holds children's details. Text that looks like a formula can't run.
- **Limits** per 15 minutes: 30 applications and 10 contact messages per visitor, 150 status changes, 40 staff emails and 20 downloads per staff member. The two public forms keep working if the count can't be read.
- **First super admin**: `npm run portal:create-admin` (see deployment.md).
- **Code**: `src/app/portal/` (pages and `actions.ts`), `src/components/portal/`, `src/lib/portal/`. Every page and action starts with `requireStaff()`, and every query takes the signed-in account.
- **Not built yet**: 2FA, seats per class, editable email templates, document uploads, SMS/WhatsApp messages.

## Account & Credential Management (no public self-registration)

Added 2026-12-17. There is no open sign-up — nobody can register themselves. Every account is created by someone above them in the role hierarchy.

**Bootstrapping the first account:**
Since nobody can create a Super Admin except another Super Admin, the very first Super Admin account can't be made through the UI — it has to be seeded directly (a one-time setup script or manual database entry at deployment). After that, the UI handles everything.

**Who can create/edit what:**
- **Super Admin**: creates, edits, and deactivates accounts for any role at any campus (Campus Admin, Admissions Officer). Can update any account's email or trigger a password reset. Can also create additional Super Admin accounts if needed.
- **Campus Admin**: creates/edits/deactivates Admissions Officer accounts *only within their own campus* (per the three-tier role model above). Cannot touch other campuses or Super Admin accounts.
- Deactivate, don't delete — when staff leave, suspend the account rather than removing it, so the audit log and application history it's attached to stay intact.

**Self-service password reset vs. credential change requests — these should be two different flows, not one:**
- *Forgot password* (staff still has access to their registered email): standard self-serve flow — staff requests a reset, a secure time-limited reset link is emailed to the address already on file, no admin involved. This is routine and shouldn't need to wait on a human.
- *Credential change request* (changing the registered email itself, or lost access to the current email entirely — the scenario you described): this is more sensitive (it's changing the account's identity, not just its password) and should go through Super Admin approval:
  1. Staff submits a request from their account: what they want changed (new email address, or "I've lost access, please reset me") plus an optional reason.
  2. Request lands in a **"Pending Account Requests"** queue visible to Super Admin — requester name, campus, role, what's being requested, timestamp.
  3. Super Admin **Approves** or **Rejects**:
     - Approve + email change → a confirmation link is sent to the **new** email to verify ownership before the change takes effect (prevents someone typo-ing or hijacking an account via a bogus request).
     - Approve + password reset → Super Admin triggers a secure reset link sent to the (verified) email on file. Super Admin never sees or sets a raw password directly — avoids passwords ever sitting in plaintext in an email or admin screen.
     - Reject → optional reason attached.
  4. Either way, the requester is notified of the outcome (approved + next steps, or rejected + reason) and the request's status updates from **Pending** to **Approved** or **Rejected** — nothing sits in limbo.
  5. Logged in the audit trail, same as application status changes.
- The same request/approval pattern extends naturally to **Alumni** accounts if/when those exist (per the differentiated-views section below) — same flow, just a different account type.

**Worth adding on top of what was described:**
- Optional 2FA for Super Admin and Campus Admin accounts — they're handling children's personal data, worth the extra step.
- Rate-limit credential change requests per account (e.g. don't allow spamming the queue).
- Super Admin gets a full accounts list across every campus — role, status (active/suspended), last login — for a quick at-a-glance audit.

## Duplicate Application Prevention

Added 2026-12-17. Before a new application is accepted, check whether the applicant already has an **active** application elsewhere.

**Matching logic:** match on phone number **+** student full name **+** date of birth together — not phone number alone. A shared family/parent phone number is common (siblings applying separately), so phone-only matching would wrongly block a sibling's application. The combination avoids that false positive while still catching true duplicates.

**What counts as "active" (blocks a new application) vs. not:**
- Blocks: Draft, Submitted, Under Review, Test/Interview Scheduled, Waitlisted, Accepted (not yet Enrolled).
- Does **not** block: Enrolled, Rejected, or Cancelled — a student who was rejected elsewhere, already enrolled, or withdrew their own prior application should be free to apply again without being stuck.

**Flow:**
1. Student starts a new application (any campus, including the same one).
2. System checks for an existing active application matching phone + name + DOB.
3. If found: stop before the new form opens, and show "You already have an active application with **[Campus Name]** (Status: **[X]**). Please cancel that application first if you'd like to apply elsewhere." with a direct link to manage it.
4. Managing/cancelling the existing application happens through the same public "Track My Application" page (reference number + phone, no login needed) — a self-service **Cancel Application** action, not something they have to call or email staff for.
5. Once cancelled, they're free to submit the new application immediately.

## Suggested additions (agreed to track, not yet built)

**Roles & permissions — three tiers, not two:**
- Super Admin (all campuses, full control)
- Campus Principal/Admin (full control of their own campus, manages their own staff accounts)
- Admissions Officer (processes applications for their campus, no account management)

**Accountability:**
- Audit log on every application — who changed status, when, to what. Needed for both internal accountability and answering parent disputes ("why was my child rejected").

**Richer status workflow than Accept/Reject:**
Draft → Submitted → Under Review → Test/Interview Scheduled → Waitlisted → Accepted → Enrolled (fee paid) → Rejected. Matches the fact that a placement assessment already exists in the real admissions process (see `deep-content-audit.md`).

**Applicant-facing tracking (no login required for applicants):**
- An application reference number issued immediately on submission.
- A public "Track My Application" page: reference number + phone number → status, no account needed.

**Operational features:**
- Seat/quota tracking per grade per campus — real-time remaining seats, optional auto-waitlist when full.
- Session/year versioning — applications tagged to e.g. "Session 2026-2027" so years don't collide and historical reporting still works.
- Duplicate-application detection — see the dedicated "Duplicate Application Prevention" section above for the full flow.
- Bulk export (Excel/CSV) per campus or per session, for board-level reporting.
- Super Admin dashboard: applications per campus per grade, submitted→accepted→enrolled conversion funnel, trends over time.

**Communications:**
- Templated, editable emails/SMS rather than ad hoc — "Application Received," "Document Needed," "Interview Scheduled," "Accepted – Next Steps," "Rejected," each with merge fields (student name, campus name). Super Admin manages templates.
- Consider **WhatsApp Business API** alongside or instead of SMS — likely more reliable/affordable for Pakistani numbers than a generic SMS gateway, and the site already uses WhatsApp as a trust channel.

**Security/data handling:**
- Campus staff must only ever see their own campus's applicants at the data layer (not just hidden in the UI).
- A real retention/backup policy for applications year over year.

## Differentiated site views (related, same future phase)

- **Prospective parents/students** (today's main audience): what already exists — Admissions, Fee Structure, Achievements, Gallery, FAQ — plus the "I am a..." homepage entry point (separately proposed, not yet built, see `phases.md`).
- **Current parents**: PTM dates, their specific campus's contact (not the generic office), fee due reminders, and eventually a login showing their child's attendance %, results history, fee payment history.
- **Current students**: don't duplicate Google Classroom (already the LMS) — link out to it clearly, and keep our own site focused on what Classroom doesn't do: achievement records, co-curricular sign-ups, event calendar.
- **Alumni**: later, an opt-in alumni directory, invitations back for PEACE Festival, possibly a referral/mentorship angle.
- **Staff/faculty**: existing portal links (Classroom, staff mail) plus, eventually, the admissions portal itself and an internal announcements page.

## Optional (parked 2026-12-23): parent & student area

Not scheduled. The user asked to keep these details on file in case it is needed later. Building it changes scope: `projectrequirement.md` currently says "no student portal", so update that first.

**Decide first: where the data lives today.** If the school uses school management software for fees, attendance and results, pull from it (API or file export) rather than retyping. If it is Excel or paper, campus staff upload an Excel file per month or term in the staff portal (the reverse of the existing Excel export). Double entry by teachers is the main way this would fail.

**How it would work**
- Accounts: campus staff create a parent account once a child is admitted (next step after the "Accepted" status). One parent account can hold several children (siblings).
- Sign-in: one-time code or link by email using the existing SMTP setup; SMS codes later if SMS is picked up again.
- Privacy: a parent sees only their own children; staff stay limited to their own campus, enforced in the queries as in the current portal.

**Features, suggested order (easiest and most useful first)**
| Feature | Effort | Notes |
|---|---|---|
| Notices | Low | Staff post to a campus, class or everyone; parents also emailed. Needs no outside data: best first step. |
| Fee vouchers | Medium | Monthly voucher (amount, due date, bank details), PDF download, paid/unpaid status. Online payment is a separate, bigger step. |
| Results / report cards | Medium | Per term, by Excel upload or PDF report cards. |
| Attendance | Highest | Daily data. Easy only if the school software has it; otherwise needs a daily marking screen for teachers. |

**Questions for the school**
1. Do they use school management software? Which one, and can it export data?
2. Which of the four do parents ask about most?
3. Is there an email address on file for every parent? (Decides sign-in.)
4. One fee voucher layout for all campuses? Which banks appear on it?

## Sequencing (per user's plan, 2026-12-17)
1. Finish current static-site polish (the "minor changes" round).
2. Commit + push existing work to GitHub (`mujq1695/The-Peace-Group-of-Colleges`).
3. Build this portal/staff-admin system.
4. Integrate SMTP (email) + SMS flow.
5. Integrate a CRM so content sections (text, images, news, blog, achievement cards) become editable/dynamic without a code change.
6. Final pass: look-and-feel tweaks, issue fixes, SEO, responsiveness, deployment.
