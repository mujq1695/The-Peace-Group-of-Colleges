# Project Requirements — The PEACE Group of Schools & Colleges

## Goal
Production-ready institutional website rebuild. Next.js (App Router) + TypeScript + Tailwind CSS.
Premium institutional feel — not a generic AI template look. Fast, clean, consistent, maintainable.

## In Scope
- Marketing/informational site (no student portal, no LMS, no payment processing).
- Pages: Home, About, Academics, Admissions, Admissions/Fee Structure, Campuses (listing + per-campus detail),
  News & Events (listing + detail), Achievements, Contact, Apply (CTA — may link to an external admissions form).
- Campuses (minimum): Abbottabad (Hill + Silk campuses), Mansehra, Haripur, Mardan, Nowshera, Charsadda, Swabi, Swat.
- Mega-menu navigation for Campuses.
- Simple contact form (client-side validation; submit handler can be wired to an API route or external form service later).
- Content structured so it can be migrated to a CMS later (plain data files / JSON per content type, not hardcoded in JSX).
- SEO basics: per-page metadata, titles, descriptions, OpenGraph.
- Responsive, accessible, performant (Core Web Vitals).

## Out of Scope (for this build)
- Authentication / student or parent portals.
- Payment gateways / online fee payment.
- CMS backend (Sanity/Strapi/etc.) — content lives in local data files for now, structured to migrate later.
- Multi-language i18n (not requested).
- Native mobile apps.

## Content Strategy
- Reuse/reorganize real content from thepeace.edu.pk where available (About, Chairman's message, vision, achievements).
- Placeholder high-quality campus-style imagery until real photography is supplied.
- Keep copy concise and institutional in tone.

## Timeline (reference only, not enforced by tooling)
3-week plan — see [phases.md](./phases.md) for the checklist.
