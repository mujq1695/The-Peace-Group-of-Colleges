# The PEACE Group — Website

Institutional website for The PEACE Group of Schools & Colleges. Next.js (App Router) + TypeScript + Tailwind CSS v4. Page content is static/local; admission applications are stored in Postgres.

## Commands
- `npm run dev` — start dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
- `npm run db:migrate` — create/update database tables (needs `DATABASE_URL`)
- `npm run portal:create-admin` — create the first portal super admin

## Docs (read before the matching kind of work)
- [docs/projectrequirement.md](docs/projectrequirement.md) — scope, in/out of scope, content strategy. Read once when planning a new feature.
- [docs/architecture.md](docs/architecture.md) — folder map, data contracts, routing rules. Read before adding files, routes, or data shapes.
- [docs/design.md](docs/design.md) — color tokens, typography, signature motifs (crest logo, gold divider, etc.). Read before building or styling any UI.
- [docs/phases.md](docs/phases.md) — build checklist + open items before launch. Read at session start to pick the next task; update when done.
- [docs/content-gap-analysis.md](docs/content-gap-analysis.md) — content/feature gaps vs. the real PEACE site and top school websites, with prioritized recommendations. Read when deciding what page/section to build next.
- [docs/deep-content-audit.md](docs/deep-content-audit.md) — real policy content recovered from a full crawl of thepeace.edu.pk's sub-pages (fees, attendance, uniform, etc.), plus international top-university design/accessibility benchmarks. Read before editing Admissions, Fee Structure, Student Affairs, or About content.
- [docs/portal-system-plan.md](docs/portal-system-plan.md) — Phase 2 plan: the staff/admissions portal, per-campus accounts, application workflow, SMTP/SMS/CRM integration. The application form, database, tracking page and first version of the staff portal (`/portal`) exist. Read before scoping any portal/auth/database work so nothing agreed earlier gets missed.
- [docs/deployment.md](docs/deployment.md) — database (Neon) and email (SMTP) setup, environment variables, Vercel steps, moving thepeace.edu.pk off HosterPK (DNS/email safety), SMS options. Read before touching the database, email sending or deploying.
- [docs/website-improvement-plan.md](docs/website-improvement-plan.md) — next round (2026-12-23): portal CMS, announcement ticker + popup, go-live checklist, photo shot list, layouts/motion, features from top school sites. Read before starting any of these.

## Strict Rules
- Follow [docs/design.md](docs/design.md) exactly — do not introduce new colors, fonts, or motifs without updating that file first. Reuse the existing signature motifs (crest `Logo`, `GoldDivider`, navy stats band, gold card underline) rather than inventing new ones per page.
- Content lives in `src/data/*.ts`, typed via `src/lib/types.ts` — never hardcode campus/news/achievement content directly in a page or component.
- No `href="#"` on nav items, ever.
- Use `next/image`-ready, real-photo-style imagery conventions even for placeholders (`components/ui/PlaceholderImage.tsx`) so swapping in real photography later is a drop-in change.
- Static generation by default (`generateStaticParams` for dynamic routes) — this is a brochure site, not a dynamic app.
- `cacheComponents` is enabled in `next.config.ts` — avoid `Date.now()`/`new Date()`/`Math.random()` during render; pass fixed/parsed values instead.
- Keep this file under 100 lines. Put anything longer in `docs/`.
