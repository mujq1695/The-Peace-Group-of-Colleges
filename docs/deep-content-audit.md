# Deep Content Audit & Design Benchmark Research

Research date: 2026-12-10. Two threads: (A) international top-ranked university websites, for design/UX/accessibility patterns; (B) a full page-by-page crawl of thepeace.edu.pk's sub-pages (not just the homepage this time) to recover real policy content we'd been presenting as generic placeholder framework text.

---

## A. International Benchmark Research

Sources: Sciences Po (France), Harvard (accessibility-award winner), University of Cambridge (UK), University of Sydney (Australia), SOAS University of London (accessibility-focused). Oxford/Melbourne/Imperial blocked automated fetches (bot protection) — findings below are from the five that responded, cross-checked against a search of 2025–2026 web design award coverage (Siteimprove Global Digital Accessibility Awards, WebAward).

### Recurring patterns across all five
1. **"Skip to main content" link** — present on every single one. We don't have this. Cheap to add, meaningful accessibility win.
2. **Visible focus states on every interactive element** — explicitly called out as a differentiator, not an afterthought.
3. **Audience segmentation navigation** — Sciences Po's "You Are A..." (prospective student / faculty / alumni), Sydney's tiered contact pathways, Cambridge's separate undergrad/postgrad/alumni journeys. We have a lighter version of this via Footer "Student & Staff Portals," but nothing this prominent.
4. **Restraint over decoration** — "minimal promotional language; content assumes the university's reputation speaks for itself" (Cambridge). Real photography over stock-feeling imagery. Generous whitespace. This validates our existing gold-restraint rule in `design.md` — it's not just our house style, it's what the best-in-class sites actually do.
5. **Credibility signals front-loaded** — rankings, awards, research highlights appear early and specifically ("1st in NSW, 28th globally" — Sydney), not vague ("world-class education").
6. **Card-based modular content, consistently shaped** — image + title + CTA, same pattern every time. We already do this (CampusCard, NewsCard, AchievementCard).
7. **Custom iconography, never generic icon-pack look** — SOAS uses a 40+ icon custom sprite sheet. We already hand-build every icon as inline SVG with `currentColor` — consistent with this.

### What we should act on
- Add a real skip-to-content link (currently missing entirely).
- Add visible, on-brand (gold) focus-visible rings on nav links, buttons, and cards — right now we rely on browser default focus, which is invisible-feeling on our dark navy sections.
- Consider (not yet built — flagging for a future round, this is a navigation IA change worth discussing before building) a lightweight "I am a..." entry point (Prospective Parent / Current Parent / Student) somewhere prominent on the homepage, since this recurred across every single benchmark site.

---

## B. Deep thepeace.edu.pk Crawl — Real Content We Were Missing

Previously we only had homepage-level summaries. This pass fetched the actual sub-pages. Everything below is being folded into the site; see `phases.md` for what's done.

### Real contact details (previously approximated)
- **Per-campus emails** exist and we weren't using them: `fdo.hill@`, `fdo.silk@`, `fdo.haripur@`, `fdo.mansehra@`, `fdo.mardan@thepeace.edu.pk`, plus Gmail addresses for the Nowshera sub-campuses and Charsadda/Swabi/Swat.
- **Nowshera is three separate campuses** with distinct phone/address/email each (Cantt, GT, Kalan) — not one combined entry like we had. Matches how we already treat Abbottabad Hill/Silk.
- **Admissions has its own email**, distinct from the general office: `admission@thepeace.edu.pk`.
- More precise street addresses per campus than we had (e.g. Silk Campus is "Mir Alam Town Jhangi Abbottabad," not a generic "Abbottabad, KP").

### Real program tracks (previously generic)
- Montessori is actually three sub-levels: Junior, Senior, Advance.
- Intermediate (11–12) offers **three** tracks, not two: Pre-Medical, Pre-Engineering, **and I.C.S (Computer Science)** — we were missing I.C.S entirely.

### Real admissions process (ours was invented)
The actual process is a 5-step **online form** flow (visit site → open the online application form → complete every field → submit → follow up by phone/email), not the generic "enquire → submit paperwork → assessment → enroll" sequence we wrote. Replacing ours with the real one.

### Real fee rules (ours was vague "contact your campus")
Specific, real rules exist: day-scholar fees due by the 5th with a daily late fine; fees are non-refundable including advance payment; Computer Science students pay a Rs. 300 surcharge; boarder fees exclude extras (medical, laundry, etc.); transfer certificates are withheld until dues are cleared.

### Real Student Affairs policy (ours was deliberately generic framework language)
- **Attendance**: PEACE's actual standard is 100% attendance (explicitly stated as exceeding the Board's own 75% minimum), with written-only leave requests, and real financial/enrollment consequences for unexcused absence.
- **Results**: real passing thresholds — 50% aggregate for internal promotion, 70% per-subject for board-exam eligibility (classes IX–XII) on send-up/detention tests.
- **PTMs**: held after each of the first three terminal exams; the institution is explicit that parental disengagement is treated seriously.
- **General & Disciplinary Rules**: a real, fairly extensive code of conduct exists (ID card policy with fines, prohibited items, academic honesty, respect for staff, and broad Principal authority up to expulsion). We're folding in the real *themes* in professional, measured language rather than reproducing the full punitive clause list verbatim — see the editorial note in `phases.md`.
- **Uniform**: real specifications exist for Montessori and Classes 1–10 (boys) — summer/winter variants, down to sock color and badge placement. We only had Montessori + Classes 1–10 boys; girls' and senior (11–12) uniform specifics weren't on the page we found and should be confirmed with the school.
- **Co-Curricular**: a previously-unknown detail — PEACE runs an **English Literary Society** and **Bazm-e-Adab** (literary society), and publishes a **College Annual Magazine** of student creative writing. Real, additive content.

### Real institutional content we hadn't used at all
- **16 stated differentiators** ("What Makes Us Different") — e.g. scholarships & prizes, daily attendance/performance reporting, individual attention, exposure on national/international platforms. Real, in the institution's own words.
- **8 stated objectives** ("Our Objectives").
- **The College Council** — a real governance body (Vice Principal/DOS + senior faculty) that sets educational policy, previously not mentioned anywhere on our site.
- **The Tutorial System**, described in its own real words: built "to establish a bond between the teacher and the taught," designed to surface each student's "dormant potentials." Much more specific than our generic "intensive tutorial system" line.

---

## Editorial note on tone
Several real policies (disciplinary rules, attendance penalties) are stated in fairly stark, punitive language on the source site. We're keeping the real *substance* (these are genuine, serious policies and families should know that) but writing it in the same measured, confident, institutional voice as the rest of the site — the same restraint-over-decoration principle the international benchmarks above reinforced. Full verbatim rules (exact fines, exact clauses) belong in a downloadable handbook from the school, not reproduced clause-by-clause on the public marketing site. This is a judgment call, not a correction of fact — flag if you'd prefer the fuller verbatim version published instead.
