# Website Improvement Plan (2026-12-23)

The next round of work after the staff portal. Covers: content editing (CMS) in the portal, announcement ticker and notice popup, go-live setup, photography, new layouts and motion, and features borrowed from top school and university sites. Nothing here is built yet. The parent/student area is parked separately in [portal-system-plan.md](portal-system-plan.md).

## 1. Content editing in the portal ("CMS")

**Recommendation: build it into our own staff portal**, not a separate CMS product.
- We already have staff accounts, roles (super admin, campus admin, officer), per-campus limits, the Postgres database and a portal design. A separate CMS (Sanity, Payload) would mean a second login system and a second place to manage staff.
- Sanity is hosted and polished but puts content outside our database, and larger plans cost money. Payload runs inside Next.js but is a large framework to adopt on top of what exists.
- Pages stay fast: pages read content through Next's cache (`'use cache'` + `cacheTag`, allowed with `cacheComponents`), and saving in the portal clears just that tag. Visitors still get static-speed pages; edits show within seconds.
- Images: upload to Vercel Blob (one environment variable), resized by `next/image`.

**Who edits what**
- Super admin: everything site-wide (home page, announcements, popup, news, achievements, leadership, FAQ).
- Campus admin: their own campus page (photos, contact, facilities) and campus-only announcements.
- Admissions officer: no content editing.

**Build order** (each step usable on its own)
1. Announcements: ticker bar + notice popup (section 2).
2. News & events (create, edit, cover image, publish/unpublish).
3. Gallery and achievements.
4. Campus pages (per campus admin).
5. Page text and hero images (home, about, admissions), leadership, FAQ, fee table.
6. Change history (who edited what, when) and "restore previous version".

Content currently in `src/data/*.ts` moves into the database one section at a time; a one-off script copies the current text so nothing has to be retyped. Until a section moves, it keeps working from `src/data`.

## 2. Announcement ticker and notice popup

Both managed in the portal under "Announcements" (super admin site-wide; campus admin for their campus page only).

**Ticker bar** (thin bar above or below the top info bar)
- Several short messages (max ~120 characters), each optionally linked (e.g. "Admissions open for 2026-27: apply online").
- Slow continuous scroll; **pauses on hover and on keyboard focus**, has a pause button, and does not move at all for people with "reduce motion" turned on (they see one message at a time with arrows). Required for accessibility (WCAG 2.2.2).
- Fields: text, link, start date, end date, order, on/off. Hidden automatically when there is nothing active.
- Shown on phones too (the top info bar is hidden there today).

**Notice popup** (shown when the site opens)
- Fields: title, short text, optional image (e.g. admission poster), button text + link, start/end date, on/off, which pages (home only, or all), and how often: once per visitor until the notice changes (default), or once per visit.
- Only one popup active at a time. Not shown on `/apply`, `/track` or the portal, so it never interrupts a form.
- Built on the native `<dialog>` element: Escape and a visible close button close it, focus stays inside while open and returns afterwards, title read out by screen readers. Delayed ~1 second so it doesn't cover the page before it loads, and never shown again after a visitor closes it (remembered in the browser).

## 3. Go-live setup ("real things")

| Item | Who | Notes |
|---|---|---|
| School mailbox app password (`SMTP_PASS`) | You / school IT | Steps in [deployment.md](deployment.md). Production refuses submissions until set. |
| Switch sender to `admission@thepeace.edu.pk`, confirm each campus's email | School | Campus emails go in `src/data/campuses.ts`. |
| Remove `EMAIL_TEST_TO` in Vercel | You | Otherwise every email still goes to the test inbox. |
| Delete test applications and test staff accounts | Me, on your word | Script, after a final check of what will be removed. |
| Create real super admin + campus admin accounts | You | `npm run portal:create-admin`, then add staff in the portal. |
| Point thepeace.edu.pk to Vercel, move DNS to Cloudflare, fix SPF/DKIM, cancel HosterPK hosting | You / school IT | Step-by-step in [deployment.md](deployment.md) "Moving thepeace.edu.pk to Vercel". Hosting: Vercel; database: Neon; images: Cloudflare R2 (decided 2026-12-23). |
| Neon: production branch, backups (point-in-time restore) on | You | Free plan keeps a short history; check before launch. |
| Vercel plan | You | Hobby plan is for non-commercial use; a school site should be on Pro. |
| Vercel Blob token (for CMS image uploads) | You | Only once the CMS starts. |
| Session year, uniform lists, real achievement data, Nowshera Cantt photo | School | Already listed in [phases.md](phases.md). |

## 4. Photography

**Using Gemini or other AI tools**
- **Fine:** upscaling, sharpening, straightening and colour-correcting our real campus photos.
- **Fine with care:** generated generic scenes (students in a lab, on a sports ground). Uniforms must match PEACE's real uniforms (see the uniform guide) and the setting must look like Pakistan/KP, not a US campus.
- **Avoid:** presenting AI-made people as real PEACE students, toppers, alumni or testimonials; and changing real children's faces or bodies with AI. Parents notice an "AI look", and being caught faking students costs more trust than plain photos.
- **Best long-term:** one professional photo day per main campus, with consent forms from parents. Real photos also feed the gallery and social media.

**Shot list with file names.** Put each finished photo in `public/heroes/` with this name and tell me; the page already has a slot for it in `src/data/pageHeroes.ts`. JPG, natural daylight, real PEACE uniforms, no text or banners in the picture.

Page headers: landscape, **at least 1800 x 1000 px**. Keep the main subject in the **right two-thirds**: on computers the left third fades away behind the title; on phones the photo is cropped to a wide strip.
| File | Page | Shot |
|---|---|---|
| `admissions.jpg` | Admissions | Parent walking a young child in uniform through the school gate, or a smiling first-day class. |
| `fee-structure.jpg` | Fee Structure | Parent at the admissions/accounts desk with a staff member, or a tidy campus front. |
| `academics.jpg` | Academics | Teacher with a small group in a bright classroom, students writing or raising hands. |
| `about.jpg` | About | Wide view of a campus building with students walking in front. |
| `student-affairs.jpg` | Student Affairs | Morning assembly or students in tracksuits on the sports ground (current stand-in is a cropped real photo). |
| `achievements.jpg` | Achievements | Toppers holding certificates or a trophy on stage. |
| `alumni.jpg` | Alumni | Convocation: graduates in gown and cap, cap toss or smiling group. |
| `contact.jpg` | Contact | Campus reception or front entrance, welcoming. |
| `campuses.jpg` | Campuses | Aerial or wide shot of a campus with grounds. |
| `news.jpg` | News & Events | Students performing or celebrating at an event (PEACE Festival). |
| `gallery.jpg` | Gallery | Collage-feel candid: students laughing together outdoors. |
| `faq.jpg` | FAQ | Student helping a younger student, or a teacher answering a question. |

Home page and sections:
| File | Where | Shot | Size |
|---|---|---|---|
| `home-hero.jpg` | Home top | Small group of students in uniform walking and smiling in front of a campus building, space on the left for the headline (like `public/example/hero idea 1.jpg`). | 2400 x 1200 |
| `student-cutout-1.png`, `-2.png` | Home or Admissions | Students in uniform, waist-up, **transparent background** (PNG), for the cut-out hero with floating cards (like `studentaffair.png`). | 1200 x 1600, portrait |
| `science-lab.jpg` | Academics | Students with goggles doing an experiment. | 1600 x 1100 |
| `computer-lab.jpg` | Academics | Students at computers with a teacher. | 1600 x 1100 |
| `library.jpg` | Academics / Student Affairs | Group study at a library table. | 1600 x 1100 |
| `sports.jpg` | Student Affairs | Cricket, football or athletics in action. | 1600 x 1100 |
| `cafeteria.jpg` | Student Affairs | Students eating and talking at lunch. | 1600 x 1100 |
| `arts.jpg` | Student Affairs | Art, craft or a stage performance. | 1600 x 1100 |
| `transport.jpg` | Student Affairs | School bus with students boarding safely. | 1600 x 1100 |
| `campus-<name>.jpg` | Each campus page | Front of the building in daylight (e.g. `campus-swat.jpg`). | 1800 x 800 |

Boys' and girls' sections should both be shown, dressed as the school's real uniform and local norms require.

## 5. Layouts and motion

Matches the three references in `public/example/`. Anything new gets added to [design.md](design.md) first.
- **Half-width hero with soft fade** (`hero idea 1.jpg`): text on the left, photo on the right fading into the background with a gradient mask. For inner pages (Admissions, Academics, Student Affairs, College) instead of the same full-width banner everywhere.
- **Cut-out student with floating cards** (`studentaffair.png`): navy background, student cut-out, 2 small white cards with real figures (e.g. "12 campuses", "98% board pass rate" only if true). Home page or Admissions.
- **Rounded photo frames** (`hero idea 2.jpg`): conflicts with design.md's no-round-shapes rule. Alternative in our style: tall arch-topped frames echoing the crest, or keep rectangles. Needs your choice before design.md changes.
- **Image and text side by side, alternating** left/right down a page (Student Affairs, About).
- **Scroll reveal**: sections fade and rise slightly into view once, short (300-500 ms), using CSS and IntersectionObserver, with no extra library; turned off for "reduce motion". Counting-up numbers in the navy stats band.
- **Slow zoom on hero photos** (Ken Burns), also off for reduce motion.
- Keep it restrained: one effect per section, nothing that delays reading or hides content until it animates.

## 6. Features seen on top school and university sites

Prioritised for PEACE (12 campuses across KP, parents as the main audience).

**High value**
1. **Book a campus visit**: a short form per campus (date, time, child's class) that lands in the portal like applications and emails the campus. Universities list scheduling visits as a main call to action.
2. **Find your nearest campus**: map of all campuses with distance, classes offered, boarding, and one-tap call/WhatsApp/directions.
3. **Video tour per campus**: a 1-2 minute walk-through on each campus page (YouTube embed). Virtual tours are now expected on university sites.
4. **Parent and student stories**: short quotes or videos from real parents and students, on the home page and Admissions.
5. **Results wall**: board toppers per year with photos, grades and campus, from the CMS.
6. **Events calendar**: PTMs, exams, holidays, sports day, PEACE Festival; can export to phone calendar.
7. **Urdu version** of the main pages (home, admissions, fees, contact): many parents read Urdu more comfortably. Uncommon among competitors, so a real difference.

**Also worth having**
8. Downloadable prospectus (PDF) per section.
9. Admissions timeline with key dates (test, interview, results), updated from the CMS.
10. Fee estimate: choose campus and class, see monthly fee and admission charges.
11. Careers page with current openings.
12. Site search.
13. Newsletter / WhatsApp channel sign-up.

## Suggested order
1. Go-live setup that is ready now (section 3) so the site is genuinely usable.
2. Layout and motion upgrades with the photos you have plus new ones as they arrive (sections 4-5).
3. Announcements ticker + popup with their portal screen (section 2): first piece of the CMS.
4. Rest of the CMS in the order in section 1.
5. Features from section 6, starting with Book a visit and Find your nearest campus.

## Sources
- School site roundups: [School Jotter, best school websites 2026](https://www.schooljotter.com/best-school-websites-2026/), [Freshy Sites, best private school websites](https://freshysites.com/web-design-development/best-private-school-websites/), [Colorlib examples](https://colorlib.com/wp/best-school-website-design-examples/)
- University sites: [Concept3D, best university website designs](https://concept3d.com/blog/higher-ed/best-university-website-designs/), [Concept3D, 11 features](https://concept3d.com/important-university-website-features), [HubSpot, best college websites](https://blog.hubspot.com/marketing/best-college-websites), [University of Cincinnati homepage relaunch](https://www.uc.edu/news/articles/2020/04/n20904795.html)
- Popups: [University of Washington, accessible popups](https://www.washington.edu/accesstech/checklist/popups), [UGA popups guide](https://dash.uga.edu/popups/)
- CMS: [Payload vs Sanity for Next.js 2026](https://dev.to/nayankyada/payload-cms-vs-sanity-for-nextjs-in-2026-an-honest-comparison-498), [Sanity vs Payload](https://sanity.io/sanity-vs-payload)
- Pakistani reference: [Aitchison College](https://aitchison.edu.pk/), [LUMS](https://lums.edu.pk/)
