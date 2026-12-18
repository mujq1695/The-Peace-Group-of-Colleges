# Architecture — The PEACE Group of Schools & Colleges

## Stack
Next.js (App Router, TypeScript), Tailwind CSS. No database — content is static/local (migratable to a CMS later).

## Folder Map
```
src/
  app/
    layout.tsx                 Root layout (Header, Footer, fonts, metadata)
    page.tsx                   Homepage
    globals.css                Design tokens + Tailwind layers
    about/page.tsx
    academics/page.tsx
    admissions/page.tsx
    admissions/fee-structure/page.tsx
    student-affairs/page.tsx    Single page, anchor-linked sections (attendance, results, PTM, conduct, uniform, withdrawal, co-curricular)
    campuses/page.tsx           Campus listing
    campuses/[slug]/page.tsx    Campus detail (generateStaticParams from data/campuses.ts, instant=false, EducationalOrganization JSON-LD)
    gallery/page.tsx             Category-filterable photo gallery (client-side filter, no backend)
    news/page.tsx                News listing
    news/[slug]/page.tsx         News detail (generateStaticParams, instant=false, Article JSON-LD)
    achievements/page.tsx
    faq/page.tsx                 Categorized FAQ accordion (footer-linked, not in primary nav — secondary content)
    alumni/page.tsx              Honest "share your story" page — no fabricated testimonials or portal; real email/WhatsApp CTAs only
    contact/page.tsx
    api/contact/route.ts         POST handler for contact form (stub: validate + log/forward)
    sitemap.ts                   MetadataRoute.Sitemap — static routes + campuses + news, from data/* (no DB query)
    robots.ts                    MetadataRoute.Robots — allow all, disallow /api/, points to sitemap.xml
  components/
    layout/        Header, TopBar, DesktopNav (mega-menu), MobileNav, Footer, SearchOverlay (client, Ctrl/Cmd+K)
    ui/             Button (supports `external` for off-site CTAs), SectionHeading, Container, Logo (crest), GoldDivider, PlaceholderImage, WhatsAppButton
    sections/       Hero, StatsBar, VideoSection, WhyChoosePeace, GalleryGrid (client, category filter + mosaic layout), FaqAccordion (client)
    cards/          CampusCard, AchievementCard, NewsCard
    forms/          ContactForm
    seo/            JsonLd — thin wrapper for the `<script type="application/ld+json">` pattern, reused by layout/campus/news
  data/
    campuses.ts         Campus content (typed array), one entry per campus
    news.ts             News/events content
    achievements.ts     Toppers/results content (placeholder marks pending real figures)
    studentAffairs.ts   Attendance/results/PTM/conduct/withdrawal policy content + co-curricular activities
    gallery.ts          Gallery items by category (placeholder captions grounded in real PEACE events)
    faq.ts              FAQ content, grouped by category — answers cross-reference other pages' real content rather than inventing new facts
    searchIndex.ts      Combined, typed search index (pages + campuses + news + achievements) consumed by SearchOverlay
    nav.ts              Navigation + mega-menu structure
  lib/
    types.ts        Shared TS types (Campus, NewsItem, Achievement, PolicyPoint, ProcessStep, CoCurricularActivity, GalleryItem, FaqItem, SearchEntry, Nav*)
    site.ts         SITE_URL / SITE_NAME / SOCIAL_PROFILES — single source for sitemap, robots, JSON-LD, metadataBase
public/
  favicon.ico only — no static image assets yet, all imagery is PlaceholderImage pending real photography
```

## Data Contracts (local, typed — no DB)
- `Campus`: slug, name, region, tagline, description, programs[], contact{phone[],address,email?}, heroImageLabel
- `NewsItem`: slug, title, date, excerpt, body[] (paragraphs), category
- `Achievement`: label, title, subtitle, marks, percentage, tagline, icon
- `PolicyPoint` / `ProcessStep` / `CoCurricularActivity`: see `studentAffairs.ts` — same pattern, typed arrays, no inline content in pages

Each is a plain TS object array in `src/data/`. Swapping to a CMS later means replacing the fetch inside these modules — page components stay unchanged (always import from `data/`, never inline arrays in pages).

## API
- `POST /api/contact` — validates body, returns `{ ok: true }` or `{ ok: false, errors }`. No persistence layer yet; wire to email/CRM when available.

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
