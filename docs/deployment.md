# Deployment — Database, Email, Vercel, Domain, SMS

## Database (Neon Postgres)
Stores applications for "Track My Application" and, later, the staff portal.

1. On vercel.com open the project → Storage → Create Database → Neon, on the free plan. Pick a region near the one the site's functions run in, and connect it to the project. Vercel then sets `DATABASE_URL` for the live site.
2. Copy `DATABASE_URL` from that database's page into `.env.local`. It contains the password, so never commit or share it.
3. Run `npm run db:migrate` once to create the tables, and again whenever a file is added to `db/migrations/`. Never edit a migration that has already run.
4. Redeploy the site.

### First portal account
Run `npm run portal:create-admin -- "Full Name" name@example.com https://<site-address>` once. It prints a one-time link for choosing a password. Open it yourself and don't share it. Everyone else is added from `/portal/staff`. Running it again for the same super admin prints a new link.

Until `DATABASE_URL` is set, applications are still emailed but not saved, and can't be tracked. The local site and the live one share this database, so delete test applications before launch, or make a separate Neon branch for testing.

## Email (SMTP)
The school's email already runs on Google Workspace (its MX records point to Google), so the website sends through one of the school's own mailboxes. That is free, needs no DNS changes, and messages come from a `@thepeace.edu.pk` address. A paid Workspace account can send 2,000 messages a day.

| What happens | Email goes to |
|---|---|
| Application submitted | The chosen campus (`campus.contact.email` in `src/data/campuses.ts`), with every detail, and a copy to `admission@thepeace.edu.pk` |
| Application submitted, family gave an email | The parent or guardian, with the reference number only |
| Contact form | The chosen campus with a copy to `info@thepeace.edu.pk`, or only there if none was picked |

### Setup (by whoever can sign in to the mailbox)
1. Sign in as `admission@thepeace.edu.pk` and turn on 2-Step Verification.
2. Open https://myaccount.google.com/apppasswords and create one named "Website". If the page is unavailable, the Workspace administrator has to allow 2-Step Verification first.
3. Put the 16-character password in `SMTP_PASS`, locally in `.env.local` and in Vercel's settings. Never commit it or send it in chat.

### Test with your own Gmail first
In `.env.local`, set `SMTP_USER` and `EMAIL_TEST_TO` to your own Gmail address and `SMTP_PASS` to an app password from that account. Restart `npm run dev` and submit the forms. Every email arrives in your inbox, and its subject says who would have received it.

### Environment variables
| Name | Value |
|---|---|
| `DATABASE_URL` | The Neon connection string. Vercel sets it when the database is connected |
| `SMTP_USER` | `admission@thepeace.edu.pk` (required) |
| `SMTP_PASS` | The app password (required) |
| `EMAIL_TEST_TO` | Your own address while testing: all email goes there instead of to campuses and families. **Remove it in Production at launch.** |
| `SMTP_HOST`, `SMTP_PORT` | Only for another provider. Default `smtp.gmail.com`, `465` |
| `EMAIL_FROM` | Only if the sender differs from `SMTP_USER` |

Without `SMTP_USER` and `SMTP_PASS`, `npm run dev` accepts forms but sends nothing, and production refuses them and asks the family to call.

**Fallback: Brevo.** 300 emails a day free, with Brevo branding. It needs DNS records for `thepeace.edu.pk` (managed at HosterPK). Set `SMTP_HOST=smtp-relay.brevo.com`, `SMTP_PORT=587`, Brevo's login and SMTP key, and `EMAIL_FROM`.

## Vercel
1. Push the code to GitHub.
2. On vercel.com: Add New → Project → import the repository. Next.js is detected; change no build settings.
3. Add the environment variables above, including `EMAIL_TEST_TO`, then Deploy.
4. On the `*.vercel.app` address, submit one test application and one contact message.
5. At launch: follow **Moving thepeace.edu.pk to Vercel** below.

- Plan: Vercel's free Hobby plan is for personal, non-commercial use. A fee-charging school probably counts as commercial and needs Pro; ask Vercel if unsure.
- Spam: the forms have a hidden trap field and a limit per visitor. If spam still gets through, add a rate-limit rule for `/api/*` in Vercel's Firewall.

## Moving thepeace.edu.pk to Vercel

### What is there today (checked 2026-12-23)
| Part | Where | Notes |
|---|---|---|
| Website | HosterPK, Windows Plesk (IIS / ASP.NET), server `66.165.248.146` | Cannot run this Next.js site. |
| DNS ("address book") | HosterPK nameservers `ns1/ns2.w1.hosterpk.com` | Deleted if the hosting account is cancelled. |
| School email | **Google Workspace** (MX `aspmx.l.google.com` + alt1-4) | Not affected by moving the website, as long as the MX records survive. |
| `admissions.thepeace.edu.pk` | HosterPK | A frame around the old Google Form. Redirect it to `/apply` at the switch. |
| `mail.`, `webmail.` | HosterPK | Probably Plesk defaults. **Ask the school** whether anyone uses mailboxes in HosterPK's panel before cancelling. |
| SPF (TXT `v=spf1 ...`) | HosterPK DNS | Lists HosterPK servers but **not Google**, so Gmail-sent form emails may go to spam. Fix in step 1. |
| DKIM (`google._domainkey`) | none | Add in step 1. |
| DMARC (`_dmarc`) | `v=DMARC1; p=none` | Report-only. Leave as is for now. |
| Domain registration | PKNIC (.edu.pk) | Renewed separately from hosting; keep paying it. |

**Needed from the school:** login to the HosterPK control panel; login to the domain at PKNIC (only for step 5); what they pay HosterPK now.

### Order (nothing goes offline until step 4)

**1. Fix email sending (safe to do now, at HosterPK DNS)**
- Edit the single existing SPF TXT record and add `include:_spf.google.com` before `~all`. Never create a second SPF record: two SPF records break both.
- DKIM: Google Admin console → Apps → Google Workspace → Gmail → Authenticate email → Generate new record (2048-bit). Add the TXT record it shows (`google._domainkey`) at HosterPK, wait an hour, then click Start authentication.
- Check with an SPF/DKIM checker (e.g. MXToolbox). SPF allows at most 10 lookups; if the checker says "too many lookups", drop the HosterPK entries after step 6.

**2. Prepare (a day before the switch)**
- Write down or screenshot **every** DNS record at HosterPK (A, CNAME, MX, TXT, SRV), with values.
- Lower the TTL of the main domain and `www` records to 300 seconds, so the switch takes minutes, not hours.
- Back up the old site from Plesk (Backup Manager, or download the files) in case anything needs recovering.
- In Vercel production: `EMAIL_TEST_TO` removed, real `SMTP_USER` / `SMTP_PASS` set, redeployed, one test application received by the real campus inbox.

**3. Add the domains in Vercel**
- Project → Settings → Domains → add `thepeace.edu.pk`, `www.thepeace.edu.pk` and `admissions.thepeace.edu.pk`.
- Vercel shows the exact records to create (an A record for the main domain, a CNAME for `www` and `admissions`). Use **those values**, not values copied from older guides.
- Set `www` to redirect to `thepeace.edu.pk`.
- `admissions.thepeace.edu.pk` → `https://thepeace.edu.pk/apply`: add a host-based redirect in `next.config.ts` (`redirects()` with `has: [{ type: "host", value: "admissions.thepeace.edu.pk" }]`) in the same release as the switch.

**4. Switch (at HosterPK DNS)**
- Change **only** the main domain A record, `www` and `admissions` to Vercel's values.
- Do **not** touch MX, the TXT records (SPF, DKIM, DMARC, `google-site-verification`) or anything else.
- Within minutes to an hour Vercel shows the domains as valid and issues HTTPS certificates itself.
- Check: home page, `/apply` (send one test), `/track`, `/portal/login`, the old `admissions.` link, and send an email **to** an @thepeace.edu.pk address from an outside account to confirm mail still arrives.
- Keep HosterPK hosting paid for about one month as a fallback.

**5. Move DNS off HosterPK (before cancelling)**
- Create a free Cloudflare account → Add site → `thepeace.edu.pk`. Cloudflare imports existing records; compare them line by line with the step 2 list and add anything missing (especially all MX and TXT records).
- For the Vercel records, set the cloud icon to **DNS only (grey)**: Vercel advises against putting Cloudflare's proxy in front of it.
- At PKNIC, change the nameservers to the two Cloudflare shows. Changes can take up to 24-48 hours; both old and new answer correctly meanwhile because the records match.
- Check again: website loads, incoming and outgoing email works.

**6. Cancel HosterPK hosting**
- Only after step 5 is confirmed and the school has said no one uses HosterPK mailboxes.
- Then tidy SPF: remove the HosterPK, mailchannels and other old entries, leaving `v=spf1 include:_spf.google.com ~all` (plus any other service that really sends mail as @thepeace.edu.pk).

### Costs after the move
| Item | Cost |
|---|---|
| Domain renewal at PKNIC | Unchanged |
| HosterPK hosting | Stops after step 6 (about one month of overlap) |
| Vercel Pro | About $20 per member per month; check vercel.com/pricing |
| Neon, Cloudflare DNS, image storage | Free to start; paid only if usage grows |

The site address is already set to `https://thepeace.edu.pk` in `src/lib/site.ts` (used by the sitemap, robots file and email links), so no code change is needed for the address itself.

## SMS (not built yet)
There is no truly free SMS service that reaches Pakistani numbers. Options:

| Option | Cost | Notes |
|---|---|---|
| Android phone as gateway (textbee.dev, sms-gate.app) | A SIM with an SMS bundle. textbee's free plan: 50 messages a day, 300 a month | Messages come from a normal mobile number. The phone must stay on and online |
| Pakistani branded SMS provider | Paid, get quotes | Sender shows as "PEACE". Needs PTA/operator registration |
| WhatsApp Business API | About $0.015 a message | Needs a Meta business account and approved templates |

Recommendation: start with the phone gateway for low volume, and move to branded SMS when the portal starts sending status updates. It belongs next to the confirmation email in `src/lib/applications/deliver.ts`.
