# Content Gap Analysis — vs. thepeace.edu.pk and Leading School Websites

Research date: 2026-12-09. Sources: live crawl of thepeace.edu.pk, Beaconhouse School System, Aitchison College, Phillips Exeter Academy, and current (2025–2026) school-website best-practice guides. See citations at the bottom.

This doc has three parts: (A) real content on the existing PEACE site we haven't migrated yet, (B) sections standard on top school/college sites that we have neither site nor content for, (C) prioritized recommendations. Nothing here is built yet — this is the planning input for what to tackle next.

---

## A. On thepeace.edu.pk but missing from our rebuild

### A1. A whole missing nav section: "Student Affairs"
The real site has a full top-level menu we dropped entirely:
- Attendance policy
- Results (how/where students check individual results — distinct from our "Achievements" topper showcase)
- Parent-Teacher Meetings (PTM) schedule/policy
- General & Disciplinary Rules
- Withdrawal / Discharge Rules
- Uniform policy
- Co-Curricular Activities (we only surface this incidentally via News)
- Miscellaneous

**This is the single biggest content gap.** None of this needs a backend — it's all static policy text, a natural fit for a `/student-life` section with sub-pages, mirroring how we did Admissions.

### A2. Photo/video gallery
Real site has a categorized gallery (National Contest, School Events, College Events, "Fungala", Co-Curricular, Sports). We have no gallery at all — News is the closest thing, and it's not designed for a photo-grid.

### A3. Blog and Newsletter
Both exist (hosted externally on Blogger and Google Sites). We have neither a link to them nor an equivalent. At minimum these should be linked from Footer/News; at best, worth asking whether to fold them into our own `/news` instead of maintaining three disconnected channels.

### A4. CEO message — we only built the Chairman's
Real site features both: Chairman (Mr. Sana Ullah Khan) **and** CEO (Mr. Ahmad Tashfeen Khan), plus an Abbottabad-specific Chief Executive (Mr. Maaz Ali Khattak). Our About page only has the Chairman. **Decision 2026-12-23: the site shows only the Chairman and CEO; the campus Chief Executive is not listed anywhere.**

### A5. Two campuses we may be missing entirely
The Chairman's message describes an expansion timeline — Nowshera (2001) → Abbottabad (2012) → Mansehra (2014) → Haripur/Mardan (2015) → Charsadda/Swabi (2016) → **Peshawar (2018)** → Swat (2019) → **Oghi (2020)**. Peshawar and Oghi aren't in the main Campuses dropdown (which lists the same 8 we built), so they may be closed, merged, or just inconsistently listed on their own site — **worth confirming with you** before I add or omit them.

### A6. Nowshera is actually 3 sub-locations with separate numbers
We collapsed Nowshera to one phone number. The real site lists Kalan, Cantt, and GT Hakimabad as distinct locations with distinct contacts — closer to how we treat Abbottabad Hill/Silk as two entries.

### A7. Quick-access external links (no backend needed — just links)
- **Apply Online** — a real external portal at `admissions.thepeace.edu.pk`. We only link our own internal `/admissions` page; worth adding this as the actual "submit an application" destination.
- **WhatsApp click-to-chat** — extremely common/expected in Pakistan, one link (`wa.me/...`).
- **Google Classroom** and **Faculty/Staff Mail** — quick-link for current students/staff, typically tucked in the footer or a small utility menu.

### A8. Scholarship mention
Real site states "Limited Seats Scholarship Available" (no detail). We say nothing about financial aid anywhere. Even a one-line mention on Admissions would close this gap.

### A9. More granular fee pages
Real site splits Fee Rules / Payment Schedule / Late Fee / Remittance Mode / Security Deposit / Withdrawal into separate pages; we combined them into one Fee Structure page. Fine for MVP, but if the content grows this may be worth splitting.

### A10. A much deeper Achievements archive
Real site shows topper results for 13+ years (2010–2024) across multiple boards. Ours has 3 placeholder cards. This is less a "missing feature" than a reminder that Achievements should become a real, year-filterable archive once you have the actual results data.

---

## B. Standard on top school/college sites, present nowhere (ours or theirs)

Drawn from Beaconhouse, Aitchison College, and Phillips Exeter:

| Section | Why it matters | Seen on |
|---|---|---|
| **Faculty directory / profiles** | Builds trust — parents want to know who teaches their kids | Exeter |
| **Careers / Join Our Faculty** | Every peer network has this; costs nothing to add as a static page | Beaconhouse, Aitchison |
| **Alumni network / "Old Students"** | Social proof + community; doesn't need a login — a simple static page + Google Form works | Aitchison, Beaconhouse |
| **Safeguarding / Student Protection policy** | Increasingly expected, especially internationally; a trust signal for parents | Beaconhouse |
| **Clubs & Societies / Co-curricular detail** | We mention sports/competitions in passing; peers give it a dedicated page | Aitchison |
| **Financial aid / scholarship detail page** | Exeter treats this as core to admissions messaging, not a footnote | Exeter |
| **Virtual tour / campus visit scheduling** | Especially valuable for families choosing between 9 campuses | Exeter |
| **Site-wide search** | Explicitly called out as a "must-have" in 2025–2026 best-practice guides | Exeter, best-practice guides |
| **Accessibility statement + WCAG basics** | Called out repeatedly as a 2025–2026 baseline, not a nice-to-have | best-practice guides |
| **Event calendar (not just a news feed)** | Distinct from News — parents want term dates, PTM dates, exam dates at a glance | best-practice guides |

---

## C. Recommendations — prioritized

**High value, low effort (pure static content/config, fits current scope):**
1. Build the **Student Affairs** section (A1) — biggest real gap, zero backend needed.
2. Add **WhatsApp click-to-chat** + **Apply Online** external link + Google Classroom/Staff Mail quick-links.
3. Add `sitemap.xml`, `robots.txt`, and JSON-LD `EducationalOrganization` structured data — none of this exists yet and it's a pure SEO win Next.js makes nearly free (`app/sitemap.ts`, `app/robots.ts`).
4. Style a proper on-brand 404 page (currently default Next.js).
5. Add a one-line **scholarship** mention on Admissions (A8).
6. Add the **CEO message** alongside Chairman's (A4).
7. Confirm **Peshawar/Oghi campuses** (A5) and split out Nowshera's 3 locations (A6) — needs your input, not a design decision.

**Medium effort, high payoff:**
8. **Photo/video Gallery** page, categorized, built on the card grid we already have (A2).
9. **FAQ page** (Admissions FAQ + General FAQ) — accordion component, pure static data.
10. **Careers** page — static, "email your CV to..." — no application backend needed.
11. **Alumni** page — static "share your story" + a linked Google Form, no login required.
12. **Academic calendar** — static table of term dates/holidays/exam windows.
13. Site-wide **search** across campuses/news/achievements — feasible client-side over our existing static data, no backend.

**Worth flagging but bigger lifts / needs a decision:**
14. **Faculty directory** — needs real faculty data/photos from you before it's buildable.
15. **Virtual tour** — needs either real video per campus or a 360° tour vendor.
16. **Deeper, filterable Achievements archive** — needs the real multi-year results data (see open item already in `phases.md`).
17. Folding the external **Blog**/**Newsletter** into our own `/news` instead of three disconnected channels — a content-strategy call, not a coding one.

---

## Sources
- Live site crawl: thepeace.edu.pk
- [Beaconhouse School System](https://www.beaconhouse.net)
- [Aitchison College](https://www.aitchison.edu.pk)
- [Phillips Exeter Academy](https://www.exeter.edu)
- [Key Functionalities Every School Website Must Have in 2026](https://agencypartner.com/key-functionalities-every-school-website/)
- [Top 12 Features Every School Website NEEDS In 2026](https://authenticstyle.co.uk/features-every-school-website-needs/)
- [10 Features Every School Website Should Have in 2026](https://basicsolutionsgroup.com/10-features-every-school-website-should-have-in-2026/)
- [The 5 Most Important Pages on a School Website — Schudio](https://www.schudio.com/the-5-most-important-pages-on-a-school-website-and-why-they-matter-more-than-you-think/)
