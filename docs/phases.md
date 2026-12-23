# Build Phases — The PEACE Group of Schools & Colleges

## Week 1 — Foundation
- [x] Scaffold Next.js (TS, Tailwind, App Router)
- [x] Design tokens (colors, type, spacing, serif/body fonts) wired into globals.css + layout.tsx
- [x] Core layout: Header (+ mega-menu), Footer, TopBar
- [x] Core UI: Button, SectionHeading, Container, Logo (crest), GoldDivider
- [x] Homepage — full fixed section order
- [x] Campus listing page
- [x] All 11 campus detail pages (data-driven via `generateStaticParams`) — Nowshera split into its real 3 sub-campuses (Cantt/GT/Kalan) 2026-12-10, see below

## Week 2 — Content Pages
- [x] About (Vision, Chairman's Message)
- [x] Academics (programs overview, Montessori → F.Sc)
- [x] Admissions (process, requirements, CTA)
- [x] Achievements (board toppers / results)
- [x] News & Events listing

## Week 3 — Completion & Polish
- [x] News detail page
- [x] Contact page + working contact form (posts to `/api/contact`, not yet wired to email/CRM)
- [x] Admissions/Fee Structure page
- [ ] Responsive QA pass (mobile/tablet/desktop) — built mobile-first, needs a manual device pass
- [ ] Performance pass (Core Web Vitals) — pending real images/build audit
- [x] SEO basics (per-page metadata via `generateMetadata`/`export const metadata`)
- [ ] Real content migration — achievement names/marks and campus Hill/Silk contact mapping are placeholders, see note below
- [ ] Final cross-browser + accessibility check

## Content/feature gaps identified (2026-12-09)
See [content-gap-analysis.md](content-gap-analysis.md) for the full research.

- [x] **Student Affairs** section built (`/student-affairs`) — Attendance, Results, PTMs, Conduct, Uniform, Withdrawal, Co-Curricular Activities. Co-curricular content is real (from the live site); attendance/PTM/conduct/uniform/withdrawal are written as general policy framework since exact figures (attendance %, notice periods, specific rules) weren't available — flagged inline on the page ("confirm with your campus office") rather than inventing specifics. Replace with exact policy text once provided.
- [x] **WhatsApp click-to-chat** — floating button, real number from the live site (`923423131444`), styled navy/gold rather than a generic green bubble.
- [x] **Student/Staff portal quick-links** in Footer — real external links (Apply Online portal, Google Classroom, Staff & Faculty Mail), each marked with an external-link icon. A "Staff Portal" link (internal, same tab) leads to `/portal/login`; there is deliberately no staff link in the top bar.
- [x] **Apply Online** real external portal CTA added to the Admissions page (`admissions.thepeace.edu.pk`), alongside our internal Contact/Fee Structure CTAs.
- [x] Fixed social links site-wide to the real PEACE Facebook/Instagram/YouTube URLs (previously placeholders — TopBar had a guessed Facebook handle and bare `instagram.com`/`youtube.com` links).
- [x] **`sitemap.ts` + `robots.ts`** — generated from `data/campuses.ts` + `data/news.ts`, no hand-maintained URL list beyond the static routes array.
- [x] **JSON-LD structured data** — site-wide `EducationalOrganization` (root layout), per-campus `EducationalOrganization`, per-article `Article`. Via a reusable `components/seo/JsonLd.tsx`.
- [x] **Gallery page** (`/gallery`) — category-filterable (Sports, Co-Curricular, School/College Events, National Contest, Fun Gala), mosaic layout (not a uniform grid), captions grounded in real PEACE events/competitions. Photos are still `PlaceholderImage` pending real photography. "Fun Gala" is our best reading of the live site's "Fungala" label — confirm the exact name with the school.
- [x] **CEO message** added to About page, alongside the Chairman's — real quote + bio detail fetched from `thepeace.edu.pk/ceo.html` (Mr. Ahmad Tashfeen Khan).
- [x] **Styled 404 page** (`not-found.tsx`) — on-brand navy band, crest, gold divider, helpful-links grid instead of the Next.js default.
- [ ] Peshawar/Oghi campuses — `campuses/peshawar.html` and `campuses/oghi.html` both 404 on the live site, and neither appears in its Campuses nav, so they look inactive/discontinued. Asked the user (2026-12-10); they're checking internally and will follow up — do not add until confirmed.
- [x] **FAQ page** (`/faq`) — categorized accordion (Admissions/Academics/Campus Life/Fees), footer-linked rather than in primary nav. Answers cross-reference content already established on other pages (Admissions steps, Student Affairs policies) rather than introducing new claims.
- [x] **Alumni page** (`/alumni`) — deliberately honest: no fake alumni portal, no invented testimonials/names (the live site has neither). Instead invites graduates to reach out via real email/WhatsApp; cross-links to/from Achievements.
- [x] **Site-wide search** (Ctrl/Cmd+K or the header search icon) — client-side, instant, over a typed index (`data/searchIndex.ts`) built from existing campus/news/achievement/page data. No backend, no new content to maintain separately.
- User confirmed (2026-12-10): **skip Careers page for now** — not building it.
- [ ] Remaining items from content-gap-analysis.md "Recommendations" not yet scheduled: faculty directory, virtual tour, academic calendar (holding off — needs real term dates, didn't want to invent them), folding Blog/Newsletter into `/news`.

## Deep content audit + international design benchmarking (2026-12-10)
See [deep-content-audit.md](deep-content-audit.md) for the full research (international top-university design patterns + a full sub-page crawl of thepeace.edu.pk). Everything below is now built:

- [x] **Campus data overhaul** — real per-campus emails added (`fdo.hill@…`, etc.), real precise addresses, Nowshera correctly split into 3 real campuses (Cantt/GT/Kalan) instead of one merged entry, Charsadda contact corrected, Abbottabad Hill/Silk contact mapping **confirmed** (no longer a guess — came directly off `thepeace.edu.pk/contact.html`). Campus count is now 11, propagated everywhere it was hardcoded (StatsBar, Achievements, Hero/homepage copy).
- [x] **Programs** updated to include the real tracks: Montessori (Junior/Senior/Advance), and Intermediate now correctly lists Pre-Medical, Pre-Engineering, **and I.C.S** (we were missing I.C.S entirely).
- [x] **Admissions** steps replaced with the real 5-step online-application process (ours was invented); added the real admission-specific email (`admission@thepeace.edu.pk`, distinct from the general office address).
- [x] **Fee Structure** rewritten with real rules: monthly due date + late fine, non-refundable policy, Computer Science surcharge, boarder fee exclusions, TC/exam-eligibility holds on unpaid dues.
- [x] **Student Affairs** rewritten section by section with real policy: Attendance (100% standard vs. 75% Board minimum, written-leave-only), Results (50%/70% real passing thresholds), PTM (real cadence — after each of the first three terminals), Conduct (real themes: ID cards, prohibited items — summarized gracefully rather than reproducing the full punitive clause list verbatim, see the editorial note in `deep-content-audit.md`), Uniform (real Montessori + Classes 1–10 boys' summer/winter specs), Co-Curricular (added the real English Literary Society / Bazm-e-Adab / College Annual Magazine, previously unknown to us).
- [x] **About page** — added real content we'd never used: all 16 stated differentiators ("What Makes Us Different," as a pill cloud), the real 8 objectives (condensed to 6 readable bullets), the real College Council governance structure (now a 4th "Academic Governance" pillar), and upgraded the Tutorial System copy from generic to the institution's real wording.
- [x] **Contact page + campus detail pages** — added the real per-campus emails now that we have them.
- [x] **Accessibility pass**, directly informed by benchmarking Harvard/Cambridge/Sydney/SOAS/Sciences Po: skip-to-content link (was entirely missing), visible gold `:focus-visible` rings site-wide (previously relied on invisible-feeling browser defaults), and a real fix — `SectionHeading` always rendered `<h2>`, which meant every secondary page had **no `<h1>` at all**. Added an `as="h1"|"h2"` prop and set it on each page's top-level heading only.

## Navbar fix + real-logo color theme (2026-12-17)
- [x] **Nav consolidated 9 → 7 top-level items** — grouped Student Affairs/News & Events/Gallery/Achievements into a new "Student Life" dropdown (`data/nav.ts`), alongside the existing Campuses mega-menu. Fixes the two-line label wrapping ("Student Affairs," "News & Events") that was happening at the `lg` breakpoint.
- [x] Generalized `DesktopNav.tsx`'s dropdown — new `NavItem` fields (`panelTitle`, `viewAll`, `panelCols`, `showPin`, `showDescription`) so it's not hardcoded to the campus use case anymore; `whitespace-nowrap` added to nav labels so they can't wrap to two lines even under pressure.
- [x] Fixed Header layout: logo and the right-side button group are now `shrink-0` so they can't get visually compressed when the nav is tight; wordmark hides below `sm` (icon-only on very small phones, not a bug, intentional).
- [x] **Color theme, v1**: sampled from `thepeace.edu.pk`'s wordmark logo files — blue `#3E4095`, yellow `#FFF212`. User flagged the blue as reading too purple and the yellow as too pale/neon.
- [x] **Color theme, v2 (superseded v1 same day)**: user supplied the real badge artwork directly (`public/logo-badge.png`, originally `Gemini_Generated_Image.png`) — re-sampled pixel-precise with a PowerShell `GetPixel` script: navy `#1F337E` (genuinely blue, not purple), gold `#FDC520` (richer/punchier, not neon). `gold-dark` (`#8A6C08`) tuned to actually clear WCAG AA (4.63:1) against `background`, computed, not eyeballed.
- [x] **Found and fixed a real bug this surfaced**: `Logo.tsx` always rendered its linework in pure `gold` regardless of `tone`, so the crest in the header (white background) would have gone nearly invisible once gold became bright (pure yellow has ~1.5:1 contrast against white/cream). Initially patched ~20 individual spots (card underlines, dividers, step numbers, icons, pill borders) to use `gold-dark` by hand instead.
- [x] **Replaced the manual fix with a real architecture fix, per user feedback**: a per-component "pick gold or gold-dark" decision is exactly what caused the bug, and would just break again on the next color tweak. Added a context-aware `--color-accent` token (`globals.css`) that resolves automatically via an `.on-dark` marker class on whatever element sets a dark background — components now use `text-accent`/`bg-accent`/`border-accent` and never choose between `gold`/`gold-dark` themselves. The only two deliberate exceptions (self-contained fills that must not shift with ancestor context): `Button.tsx` primary and `GalleryGrid.tsx`'s active filter pill. Full rule in `design.md`.
- [x] **Logo is now the real badge image**, not a hand-drawn SVG crest — `Logo.tsx` renders `public/logo-badge.png` via `next/image` (confirmed genuinely transparent background, pixel-checked, not just visually assumed). Same file is also `src/app/icon.png`, so it's the browser-tab favicon too. The old `tone` prop is gone (no longer meaningful for a fixed-color raster image) — removed from all 4 call sites.

## Wordmark red, footer subtitle, favicon, video button (2026-12-17, later same day)
- [x] **Removed the stale default `favicon.ico`** (the unmodified Next.js scaffold icon) — it was very likely winning over our new `icon.png` in some browsers/caches. `icon.png` is now the sole favicon source. Browsers cache favicons aggressively regardless — a hard refresh or new profile/incognito window may still be needed to see it update.
- [x] **Added a `red`/`red-light`/`peace-red` token set**, same `.on-dark`-cascade pattern as `accent` — sampled from the badge's ribbon red (`#D32D2F`), with a lighter navy-safe variant (`#FF7A7A`, 4.54:1 on navy) since the base red only clears 2.28:1 there. The word "PEACE" in both Header and Footer wordmarks now renders in `text-peace-red` instead of inheriting the surrounding navy/white text color.
- [x] **Footer wordmark now matches the Header's** — it was missing the "Schools & Colleges" subtitle line entirely; added with the same small-caps + flanking-rule treatment.
- [x] **Video play button changed to a filled gold circle** (navy triangle icon) instead of a navy circle with a gold ring — deliberately `bg-gold` fixed fill, not `accent`, same reasoning as `Button.tsx`'s primary variant (a solid brand fill shouldn't shift based on what it's placed over).

## Real icon library + homepage restructure (2026-12-18)
Reference: user-supplied screenshot of a Sunshine International School site (saved as `docs/reference/theme 1.jpg`), the original approved hero mockup (`docs/reference/mockup.jpeg`), and a real campus photo (`public/hero_img02.png`).

- [x] **Installed `react-icons`** and replaced every hand-drawn inline-SVG icon site-wide with `react-icons/pi` (Phosphor, generic/semantic icons) or `react-icons/fa6` (Font Awesome 6, brand/social marks only) — this specifically fixed the achievement badges (trophy/laurel/stars) the user flagged as looking "broken," plus ~15 other components (StatsBar, Student Affairs, nav, search, FAQ, gallery, news, WhatsApp, TopBar, Footer, video play button). See the new "Icons" section in `design.md`.
- [x] **Hero rebuilt**: real photo (`/hero_img02.png`) via `next/image` replacing the `PlaceholderImage` diagonal-stripe texture (same navy gradient-scrim technique as the original approved mockup, not reinvented); added a 5-item icon+label highlights row (Holistic Education / Experienced Faculty / Disciplined Environment / Co-Curricular Focus / Proven Results) and a floating "Enquire Now" lead-capture form (`EnquireForm.tsx`, posts to new `/api/enquiry` route — same stub-now/wire-to-CRM-later pattern as `/api/contact`).
- [x] **New `WelcomeIntro` section** (two-column: real photo + intro text + a 2×3 mini-stat grid with icons) now sits directly below the Hero, replacing the stats band's old position there.
- [x] **`StatsBar` moved further down the page** (after Achievements, before the video section) rather than removed — same content, just repositioned to match where the reference site places its equivalent dark stats band (after the programs/achievements content, not immediately under the hero).
- [x] **New `CommunitySection`** (3-column: testimonial / latest announcements / schedule-a-tour CTA) added above `WhyChoosePeace`. Built honestly, not with fabricated content: the "testimonial" column uses the real, already-sourced Chairman quote (see About page) via a new `data/testimonials.ts` — no invented parent name/quote/photo. "Latest Announcements" reuses our real `data/news.ts` entries (no new data needed). The tour CTA is a plain CTA, no content-authenticity concern.
- [x] **`WhyChoosePeace` reverted from `bg-charcoal` to `bg-navy`** per explicit request — charcoal was reading as flat black above the footer; navy matches every other dark section on the site now.
- [x] **TopBar rebuilt**: real icons added to the phone/email (previously bare text), a new address line with a pin icon, and quick-links ("Track Application" → `/track`, "Alumni" → `/alumni`; the earlier "Student Portal" link to Google Classroom was removed because it opened Google's generic sign-in, and the header's Apply Now button already covers applying) alongside the social icons — mirroring the reference's utility-bar pattern using only real pages/destinations we actually have (no invented "Careers"/"Parent Portal" pages).
- [x] **Logo/wordmark fixes**: badge size increased (40→50 in Header, 36→48 in Footer) since the artwork's detail was unreadable at the old size; the "Schools & Colleges" subtitle's flanking rule lines are now `flex-1` so the line auto-matches the title line's width instead of a fixed, mismatched 3px stub.
- [x] **Video play button**: added a navy border ring around the gold fill, an inner ring around the play icon itself, and a soft YouTube-style halo that expands and fades in on hover (`group-hover:scale-[1.35] group-hover:bg-gold/25`) — not a wide glow.
- [x] **Removed the stale default `favicon.ico`** (unmodified Next.js scaffold icon) so `icon.png` is the sole favicon source — browsers still cache favicons aggressively regardless; a hard refresh/incognito window may be needed to see it update.

## Hero/welcome/topbar fit-and-finish + achievements redesign (2026-12-18, later same day)
- [x] **Hero highlights row**: icons now sit in circular translucent badges (centered column, label below), not bare icons — matches the user's reference crop exactly.
- [x] **`WelcomeIntro` restructured**: photo + intro text now form one combined block (side-by-side), with the 6-item stats grid moved into its own separate card with a tinted (`bg-background`) border — previously the stats were just inline under the text, not a distinct card.
- [x] **TopBar icons enlarged** (12–13px → 14–15px, `shrink-0` added) and re-verified center-aligned with their text.
- [x] **Video play button swapped to navy fill / gold border** (was gold fill / navy border) per explicit request.
- [x] **Cleaned up a dangling `EnquireForm` reference** the user had commented out directly in `Hero.tsx` (unused import + an empty reserved grid column) — Hero is back to a clean single-column full-width layout until/unless the form comes back.
- [x] **Fixed a real Next.js 16 deprecation**: `next/image`'s `priority` prop is deprecated in favor of `preload` (same boolean) — caught via IDE diagnostics in `Hero.tsx`/`Logo.tsx` and fixed before it surfaced as a build warning.
- [x] **Achievement cards redesigned** from a user-supplied reference component: floating circular badge overlapping the card's top edge, board label, title, divider, student name/roll (honest placeholders — "Student Name" / "(Roll No. XXXXXX)", not invented specific identities), divider, a bordered icon box + "Marks Obtained" block, divider, star + note. Adapted to our own navy/gold/`accent` tokens and `react-icons/pi` icons rather than the reference's own hex colors/Font Awesome icons, to stay consistent with the rest of the site. `Achievement` type reshaped (`board`/`studentName`/`studentDetail`/`grade` replacing `label`/`subtitle`/`percentage`/`tagline`) — used on both the homepage and `/achievements`.
- [x] **Achievements page summary bar redesigned** to a divided 4-column row (3 real stats + a "Learn More About Our Journey" link to `/about`) matching the reference — deliberately did **not** include the reference's "25,000+ Alumni Network" stat since we have no real number for that; kept only verifiable stats (20+ Years, 11 Campuses, 100% Commitment to Quality).

## Achievements grouping, contact directory, gallery/home fixes (2026-12-18, later same day)
- [x] **`WhyChoosePeace` reverted back to `bg-charcoal`** (superseding the navy revert earlier the same day) — explicit follow-up request; charcoal is now the final, confirmed state for the section above the footer.
- [x] **Achievements page now groups by board**: `data/achievements.ts` expanded from 3 to 6 entries across the real BISE boards that serve our campuses' districts (Abbottabad Board, Mardan Board, Swat Board) plus the existing cross-board highlight — same honest-placeholder convention (`studentName`/`studentDetail` remain generic until real names are confirmed). `/achievements` now renders a heading + divider per board with that board's cards below, matching the real site's homepage pattern. Homepage keeps a flat 3-card "featured" slice (`achievements.slice(0, 3)`) rather than growing to all 6, so the homepage section doesn't balloon.
- [x] **Contact page campus directory rebuilt**: `CampusContactCard` (shared card, phone/email each paired with a `CopyButton` using `navigator.clipboard`), `CampusCarousel` (4 cards per page, CSS-transform sliding track, dot indicators, auto-advances every 4.5s, loops, pauses on hover/resumes on mouse-leave — no arrow buttons), `CampusDirectoryModal` (all 11 campuses, same backdrop-blur/centered-panel/Escape-to-close pattern as `SearchOverlay`), wired together by `CampusContactPanel`. "Main Office" renamed to "Head Office".
- [x] **Gallery grid gap fix**: added `[grid-auto-flow:dense]` for better gap-packing, and 2 new items (bringing the "All" filter's count 18 → 20, cleanly divisible by 4) to remove the trailing empty cell in the bottom-right corner.
- [x] Verified via `tsc --noEmit`, `eslint .`, `npm run build` (all clean) and grepped the static `.next/server/app/*.html` output to confirm: "Head Office" + "View All Campuses" on `/contact`, all 4 board headings on `/achievements`, the 2 new captions on `/gallery`, and `on-dark bg-charcoal` on the homepage.

## Carousel/spacing bug fixes + dead-code cleanup + git repair (2026-12-18, later same day)
- [x] **Fixed the achievement cards overlapping the board heading above them**: the floating circular badge protrudes 40px above each card's top edge, but the gap between the new board heading/divider and the card grid was only 24px. Widened to 56px (`gap-14`, matching the card's own `pt-14` clearance) and widened the within-board row gap (`gap-y-12` → `gap-y-16`) for the same reason.
- [x] **Fixed a real CSS bug in `CampusCarousel`**: the track was sized to `totalPages × 100%` and slid via `translateX(page × 100%)` — but `translateX()` percentages resolve against the *element's own* width, not the visible container, so the first slide overshot by a factor of `totalPages`, landing past all the content (pages 2/3 appeared blank). Fixed by leaving the track's width implicit (so it's exactly the container's width) and sizing each page `w-full`; verified against the actual rendered HTML, not just reasoning about it.
- [x] **Removed dead code**: `EnquireForm.tsx` and `/api/enquiry/route.ts` were built but never wired into the Hero (the user had commented out its usage) — confirmed via a repo-wide reference scan that nothing imported either file, then deleted both.
- [x] **Fixed stale copy that had drifted from the data**: "All 9 PEACE campuses" in `searchIndex.ts` (actual count is 11, already correct everywhere else), and three leftover "main office" references (`searchIndex.ts`, `not-found.tsx`, `contact/page.tsx` metadata) that predated today's "Head Office" rename.
- [x] **Git repository relocated and rebuilt from scratch**: the local `.git` had been sitting one level up, at the parent `NextJS Project` folder (so it covered this project *and* the unrelated sibling `Ecommerce Clothing Website` folder), and its object store contained stray leftover blobs from an earlier, uncommitted `git add` of this same project — no foreign history, no other branches/tags, nothing ever pushed. Deleted it entirely and ran `git init -b main` directly inside `The Peace School/` so the repo root now matches the GitHub remote's expected layout (previously the paths would have nested one `The Peace School/` folder too deep). Remote `origin` re-added; first real commit pending.
- [x] **Latest Facebook post in the footer** (`FacebookFeed.tsx`): Facebook's official Page Plugin, lazy-loaded and sized to show the page header plus the newest post, with a "See more on Facebook" link. The plugin has no single-post option; a true one-post embed would need a Graph API token from the page's admin. Contact details moved under the footer's brand column to make room.

- [x] **Leadership section** (`/about#leadership`): Chairman, CEO and Abbottabad Chief Executive with real photos, from `src/data/leadership.ts`. The Chairman/CEO message placeholders now use the same photos.
- [x] **Alumni profiles on `/alumni`**: three 2024 Abbottabad Board toppers as a starting set, from `src/data/alumni.ts`. Photos are small crops from the results poster with the position badge painted out; replace with originals, and confirm the students are happy to be featured before launch.

## Application form (2026-12-18)
- [x] **In-app application form** (`/apply`): Student → Campus & class → Education → Parent & contact → Review, with per-step validation, a draft that survives a refresh, and a reference number. Every Apply button now leads here; campus pages preselect their campus. The old external Google Form is closed, so its links were removed.
- [x] **SMTP built** (2026-12-19) for applications (campus + family confirmation) and the contact form. See [deployment.md](deployment.md).
- [ ] **Add the mailbox's app password** to `.env.local` and Vercel, then send a real test. Until then production refuses submissions on purpose.
- [ ] **SMS**: options compared in [deployment.md](deployment.md); waiting for a decision.
- [ ] Confirm with the school: the session being admitted (site says 2026-2027; their latest Facebook poster says 2027, Play Group to 9th) and which campuses offer boarding.
- [x] Contact form rebuilt: shared validation, campus list, and no more false error after a successful send.

## Real photos and deployment (2026-12-19)
- [x] Real campus, gallery, news, About and stats-band photos, the real homepage video, and real 2025 board toppers replaced the placeholders. Source: thepeace.edu.pk.
- [x] Uniform guide with photos (boys, girls, Montessori to college) from the school's posters, and a full-screen viewer for the gallery and uniforms.
- [ ] **Nowshera Cantt** shows the GT Road photo for now, as asked (the old site has only a tiny stretched one of Cantt). Replace it when the school sends one.
- [ ] Deploy to Vercel (steps in [deployment.md](deployment.md)).

## Database and application tracking (2026-12-20)
- [x] Applications saved to Postgres, one active application per student per session, with status history and per-campus access rules ready for the portal.
- [x] **Track My Application** (`/track`): status, details, and cancelling. Linked from the top bar, footer, mobile menu, /apply, the success screen and the confirmation email.
- [x] Responsive fixes: top bar, header (menu button below 1280px), hero contrast, footer, academics and alumni.
- [x] Neon database created and connected; first migration applied.

## Photos, motion, announcements (2026-12-23)
- [x] Inner pages open with `PageHero` (title + photo fading into the background) instead of a plain heading: About, Academics, Admissions, Fee Structure, Student Affairs, Achievements, Alumni, Contact, Campuses, News, Gallery, FAQ. Stand-in photos from the gallery in `data/pageHeroes.ts`.
- [x] Fade-up on scroll, counting stats, slow zoom on hero photos; all off for reduced motion.
- [x] Announcement bar under the header and a notice popup, both from `data/announcements.ts` (move to the portal with the CMS).
- [ ] Replace stand-in photos with the new HD photos (shot list with file names in [website-improvement-plan.md](website-improvement-plan.md) section 4).
- [x] Leadership shows only the Chairman and CEO (campus Chief Executive removed everywhere, 2026-12-23).
- [x] Achievements: "Board Results" and "Beyond the Classroom" (sports, olympiads, speech, festivals) with filters on /achievements; a navy "Wall of Fame" band of counted highlights at the top of /achievements; home page keeps the two sliding tabs, both the same height, pause on hover (2026-12-24). 8 real co-curricular wins from gallery captions.
- [ ] More co-curricular wins from the school, with year, result and campus for each (fields in `data/coCurricular.ts`).
- [ ] Cut-out student hero with floating cards (`public/example/studentaffair.png`): needs transparent PNG cut-outs first.

## Staff portal, first version (2026-12-20)
- [x] Sign-in, applications per campus, status changes with family emails, history, staff accounts, password links.
- [x] Migrations 002 and 003 applied, first super admin created, live on Vercel.
- [x] Editing staff accounts, My Account, email change requests, logo loader, instant filters, empty states (2026-12-21).
- [x] Reports and charts, Excel/CSV download, limits on every form and staff action, request time limits, busy buttons with a spinner (2026-12-21).
- [ ] Next: what is listed under "Not built yet" in [portal-system-plan.md](portal-system-plan.md).

- `data/testimonials.ts` has exactly one entry (the real Chairman quote) — add real parent/student testimonials once the school has collected them; the component already supports more than one (not yet built as a carousel, since there's only one entry).
- Consider (not yet built, flagged in `deep-content-audit.md`): a lightweight "I am a..." audience-segmented entry point on the homepage — this pattern recurred across every single international benchmark site we looked at.

Update checkboxes as work completes. Pick the next unchecked item at the start of a session.
