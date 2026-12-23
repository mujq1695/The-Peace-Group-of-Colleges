# Architecture — The PEACE Group of Schools & Colleges

## Stack
Next.js (App Router, TypeScript), Tailwind CSS. Page content is static/local (migratable to a CMS later). Applications are stored in Postgres (Neon) through `pg`.

## Folder Map
```
src/
  app/
    layout.tsx                 Root layout (html, fonts, metadata)
    (site)/                    The public website: every page below except portal/ and api/. Its layout adds Header and Footer (components/layout/SiteShell)
    portal/                    Staff portal: login, applications, staff accounts, server actions. See portal-system-plan.md
    page.tsx                   Homepage
    globals.css                Design tokens + Tailwind layers
    about/page.tsx
    academics/page.tsx
    admissions/page.tsx
    admissions/fee-structure/page.tsx
    apply/page.tsx               Admission application form (5 steps). `?campus=<slug>` preselects a campus
    track/page.tsx               Track My Application: reference + mobile number, with cancel
    student-affairs/page.tsx    Single page, anchor-linked sections (attendance, results, PTM, conduct, uniform, withdrawal, co-curricular)
    campuses/page.tsx           Campus listing
    campuses/[slug]/page.tsx    Campus detail (generateStaticParams from data/campuses.ts, instant=false, EducationalOrganization JSON-LD)
    gallery/page.tsx             Category-filterable photo gallery (client-side filter, no backend)
    news/page.tsx                News listing
    news/[slug]/page.tsx         News detail (generateStaticParams, instant=false, Article JSON-LD)
    achievements/page.tsx
    faq/page.tsx                 Categorized FAQ accordion (footer-linked, not in primary nav — secondary content)
    alumni/page.tsx              Alumni profiles (data/alumni.ts) + "share your story" email/WhatsApp CTAs; real people only, nothing fabricated
    contact/page.tsx
    api/contact/route.ts         POST handler for contact form: validates, emails the campus or head office
    api/applications/route.ts    POST handler for applications: re-validates, issues a reference, calls lib/applications/deliver.ts
    api/applications/{track,cancel}/route.ts   POST reference + phone; both go through lib/applications/lookup.ts
    sitemap.ts                   MetadataRoute.Sitemap — static routes + campuses + news, from data/* (no DB query)
    robots.ts                    MetadataRoute.Robots — allow all, disallow /api/, points to sitemap.xml
  components/
    layout/        Header, TopBar, DesktopNav (mega-menu), MobileNav, Footer, FacebookFeed (Page Plugin iframe, used in Footer), SearchOverlay (client, Ctrl/Cmd+K), AnnouncementTicker (client, under the header), NoticePopup (client, <dialog> once per visitor)
    ui/             Button (supports `external` for off-site CTAs; `buttonClasses()` for plain elements), SectionHeading, PageHero (inner-page title + fading photo), Container, Logo (crest), GoldDivider, PlaceholderImage, WhatsAppButton
    motion/         RevealOnScroll (one observer in SiteShell for every `data-reveal` element), CountUp (stats figures)
    sections/       Hero, StatsBar, VideoSection, WhyChoosePeace, GalleryGrid (client, category filter + mosaic layout), FaqAccordion (client), CoCurricularGrid (client, /achievements filters), WallOfFame (achievement highlights band, /achievements), AchievementsShowcase (client, home tabs that slide)
    cards/          CampusCard, AchievementCard (board results), CoCurricularCard (photo card), NewsCard, AlumniCard, LeaderCard
    forms/          ContactForm
    apply/          ApplicationForm (client; loaded via ApplicationFormLoader), StepFields, StepProgress, fields, ApplicationReview, ApplicationSuccess
    portal/         Staff portal forms, nav and badges
    track/          TrackApplication (client), ApplicationStatusCard
    seo/            JsonLd — thin wrapper for the `<script type="application/ld+json">` pattern, reused by layout/campus/news
  data/
    campuses.ts         Campus content (typed array), one entry per campus
    news.ts             News/events content
    achievements.ts     Toppers/results content (real 2025 results from the school's posters)
    admissions.ts       Current session, classes, programs, boards and other application-form options
    applicationStatus.ts  What families see for each application status
    alumni.ts           Graduates for /alumni; the section is hidden while empty
    leadership.ts       Executives shown on /about#leadership
    studentAffairs.ts   Attendance/results/PTM/conduct/withdrawal policy content + co-curricular activities
    uniforms.ts         Uniform guide by level and group: photo + item list per season (photos in public/uniforms/)
    gallery.ts          Gallery items by category and photos (public/gallery/)
    faq.ts              FAQ content, grouped by category — answers cross-reference other pages' real content rather than inventing new facts
    searchIndex.ts      Combined, typed search index (pages + campuses + news + achievements) consumed by SearchOverlay
    nav.ts              Navigation + mega-menu structure
  lib/
    types.ts        Shared TS types (Campus, NewsItem, Achievement, PolicyPoint, ProcessStep, CoCurricularActivity, GalleryItem, FaqItem, SearchEntry, Nav*)
    site.ts         SITE_URL / SITE_NAME / SOCIAL_PROFILES — single source for sitemap, robots, JSON-LD, metadataBase
    applications/   types.ts (form values + stored ApplicationRecord), validation.ts (rules shared by browser and API), deliver.ts (save + email), store.ts (all application SQL), lookup.ts (track/cancel requests), filters.ts (list filters in web addresses), trend.ts (days/weeks/months for the report chart), export.ts (Excel and CSV columns)
    portal/         accounts.ts (who may manage whom), session.ts (requireStaff), password.ts, emails.ts
    rateLimit.ts    Limits repeated requests (public forms, tracking, sign-in, password links, staff changes, exports)
    useRequest.ts   Browser requests with a time limit, dropped when the person leaves the page. Use it instead of fetch in components
    db.ts           Postgres pool and transaction helper
db/migrations/      SQL files, applied by `npm run db:migrate` (scripts/migrate.mjs)
public/
  campuses/, gallery/, alumni/, leadership/ — real photos from the school's website, cropped and compressed (max 1800px wide, JPEG)
```

## Data Contracts (local, typed — no DB)
- `Campus`: slug, name, region, tagline, description, programs[], contact{phone[],address,email?}, photos[]{src,alt} (first is the main one; empty shows PlaceholderImage)
- `NewsItem`: slug, title, date, excerpt, body[] (paragraphs), category
- `Achievement`: label, title, subtitle, marks, percentage, tagline, icon
- `PolicyPoint` / `ProcessStep` / `CoCurricularActivity`: see `studentAffairs.ts` — same pattern, typed arrays, no inline content in pages
- `AchievementHighlight` (`data/achievementHighlights.ts`): the four Wall of Fame figures, each counted from `achievements` / `coCurricularAchievements`.
- `CoCurricularAchievement` (`data/coCurricular.ts`): id, title, category (Sports / Competitions & Olympiads / Debates & Speech / Events & Festivals), level?, year?, result?, campus?, summary, photo (HeroPhoto), featured? (first three in the home page "Beyond the Classroom" tab). Only facts the school has stated; leave optional fields out rather than guess.
- `HeroPhoto` (`data/pageHeroes.ts`): {src, alt, position?} per inner page. Cropped copies of gallery photos live in `public/heroes/`.
- `Announcement[]` and `Notice` (`data/announcements.ts`): ticker messages {text, href?}; the popup {id, active, title, body, image?, action?}. Change `id` whenever the notice changes so people who closed the old one see it. No dates yet (no `new Date()` during render); start/end dates come with the portal content editor.

Each is a plain TS object array in `src/data/`. Swapping to a CMS later means replacing the fetch inside these modules — page components stay unchanged (always import from `data/`, never inline arrays in pages).

## API
- `POST /api/contact` — validates body, emails it, returns `{ ok: true }` or `{ ok: false, errors }`. Nothing is stored.
- `lib/email/` — `send.ts` (SMTP from environment variables, see [deployment.md](deployment.md)) and `template.ts` (HTML + text layout). All outgoing email goes through `sendEmail`.

## Routing Rules
- Clean slugs only (`/campuses/abbottabad`, not file-based ugly paths).
- Dynamic routes use `generateStaticParams` for SSG where content is static at build time.
- No `href="#"` on parent nav items — mega-menu parents are either real links (e.g. `/campuses`) or non-link toggle buttons.

## SEO
- `SITE_URL`/`SITE_NAME`/`SOCIAL_PROFILES` live in `src/lib/site.ts` — the only place the production domain is hardcoded. Update there if the deploy domain changes.
- Structured data uses `components/seo/JsonLd.tsx` (plain `<script type="application/ld+json">`, per Next's own guidance) — site-wide `EducationalOrganization` in the root layout, per-campus `EducationalOrganization` on campus pages, `Article` on news pages. Extend this pattern rather than inventing a new one if more schema types are needed later.
- `sitemap.ts`/`robots.ts` read from the same `data/*` arrays as the pages — no separate route list to keep in sync by hand except the static-only routes array at the top of `sitemap.ts`.

## Rendering Strategy
- Static generation (SSG) for all content pages — this is a brochure site, not dynamic data.
- `next/image` for all imagery, with explicit width/height or `fill` + sized containers.
