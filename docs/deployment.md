# Deployment — Database, Email, Vercel, SMS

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
5. At launch: remove `EMAIL_TEST_TO` from Production, redeploy, then add `thepeace.edu.pk` under Settings → Domains. At HosterPK change **only** the web records (A / `www`) to what Vercel shows. Leave the MX and TXT records alone, or the school's email stops working. The old site goes offline at that point, so keep a backup.

- Plan: Vercel's free Hobby plan is for personal, non-commercial use. A fee-charging school probably counts as commercial and needs Pro; ask Vercel if unsure.
- Spam: the forms have a hidden trap field and a limit per visitor. If spam still gets through, add a rate-limit rule for `/api/*` in Vercel's Firewall.

## SMS (not built yet)
There is no truly free SMS service that reaches Pakistani numbers. Options:

| Option | Cost | Notes |
|---|---|---|
| Android phone as gateway (textbee.dev, sms-gate.app) | A SIM with an SMS bundle. textbee's free plan: 50 messages a day, 300 a month | Messages come from a normal mobile number. The phone must stay on and online |
| Pakistani branded SMS provider | Paid, get quotes | Sender shows as "PEACE". Needs PTA/operator registration |
| WhatsApp Business API | About $0.015 a message | Needs a Meta business account and approved templates |

Recommendation: start with the phone gateway for low volume, and move to branded SMS when the portal starts sending status updates. It belongs next to the confirmation email in `src/lib/applications/deliver.ts`.
