# Design System — The PEACE Group of Schools & Colleges

## Colors (CSS custom properties in `src/app/globals.css`, exposed as Tailwind utilities via `@theme inline`)

**Current theme (since 2026-12-17, v2): real PEACE badge colors**, sampled directly (pixel-level, verified with a PowerShell `GetPixel` script, not eyeballed) from the official badge artwork the user supplied (`public/Gemini_Generated_Image.png`). A same-day v1 pass had sampled a different source image and produced a blue that read as too purple and a yellow that read as too pale — superseded; both old values are kept as a comment in `globals.css` for reference, not used.

| Token | Hex | Usage |
|---|---|---|
| `navy` (primary) | `#1F337E` | Header, headings, footer, dark bands — the real badge's blue |
| `navy-dark` | `#131F4C` | Top utility bar, deepest accents — derived (darkened ~60%) from `navy`, not separately sampled |
| `gold` | `#FDC520` | The real badge's gold/yellow — richer and more amber than a neon lemon. Raw contrast against our `background` is only ~1.5:1, so **never use `gold` directly for text/borders/hairlines on a light surface** — see `accent` below |
| `gold-dark` | `#8A6C08` | A darkened variant of the same gold, tuned to clear WCAG AA (4.63:1) against `background` — this is what actually gets used on light surfaces |
| `accent` | resolves to `gold-dark` or `gold` | **Use this, not `gold`/`gold-dark` directly, in almost every new component.** See "Context-aware accent" below — it picks the right one automatically. |
| `red` | `#D32D2F` | The real badge's red lettering — used for the word "PEACE" in the wordmark (Header, Footer) and for form errors (message text and the invalid field's border, on white). 5.02:1 on white, but only 2.28:1 on `navy` |
| `red-light` | `#FF7A7A` | Legible variant of the same red for navy backgrounds (4.54:1 on `navy`) |
| `peace-red` | resolves to `red` or `red-light` | Same `.on-dark`-cascade pattern as `accent` — use this for "PEACE" in any new wordmark instance, never `red`/`red-light` directly |
| `background` | `#F8F7F4` | Page background |
| `white` | `#FFFFFF` | Cards, content areas |
| `charcoal` | `#1A1A1A` | Dark sections |
| `text-secondary` | `#5A5A5A` | Body text |
| `border` | `#E5E2DC` | Subtle dividers |

**Previous theme** (approved-from-mockups "premium navy/gold," used before 2026-12-17 — restore these four values to revert): `navy #0A1F44`, `navy-dark #051329`, `gold #D4AF37`, `gold-dark #B8922A`. No commit boundary exists for this yet (repo had no commits when the swap happened), so reverting means manually restoring these values, not `git revert`.

### Context-aware accent — use this, not `gold`/`gold-dark` by hand
A plain `gold`/`gold-dark` split that every component has to choose between by eye is exactly how this broke the first time (a component picked `gold` on a light background and went nearly invisible, repeated across ~20 files). Fixed properly now with a third token:

- `--color-accent` is defined once in `globals.css`, defaulting to `gold-dark`.
- Any element carrying the `on-dark` class (applied directly on whatever element sets a navy/charcoal background — a `<section className="on-dark bg-navy ...">`, a navy badge `<span>`, etc.) flips `--color-accent` to `gold` for every descendant, automatically, via ordinary CSS custom-property inheritance.
- Components just use `text-accent` / `bg-accent` / `border-accent` — never decide between `gold` and `gold-dark` themselves.
- **Changing the brand yellow** is now a two-line edit (the `--color-gold`/`--color-gold-dark` values in `globals.css`) — it is no longer a file-by-file audit, because nothing references the raw tokens directly anymore except those two definitions and the two deliberate exceptions below.

**The only two places that deliberately use raw `gold`/`gold-dark` instead of `accent`:** `Button.tsx`'s primary variant and `GalleryGrid.tsx`'s active filter pill. Both are self-contained fills (navy text printed directly on a gold background) whose color must stay the same brand gold regardless of what section they're placed in — if they used `accent`, a button dropped onto a navy section would silently lose its hover-darken feedback (resting fill and hover fill would both resolve to the same `gold`). Don't convert these two to `accent`; do convert anything else.

**When adding a new dark-background element:** add `on-dark` to the same element that sets `bg-navy`/`bg-navy-dark`/`bg-charcoal` (or a navy/opacity badge like `bg-navy/70`), not to some unrelated wrapper — the class marks "this subtree is dark," and CSS inheritance does the rest.

**Implementation rule:** every icon/SVG that should carry the accent or navy color must use `stroke="currentColor"`/`fill="currentColor"` with a `text-accent`/`text-navy` class on the `<svg>` — never hardcode the hex inside a path, and never hardcode `text-gold`/`text-gold-dark` directly (this bit us once — see [[peace-school-color-refresh]] — then again, which is why `accent` exists now).

## Icons — `react-icons/pi` (Phosphor), not hand-drawn SVGs
Every hand-rolled inline-SVG icon in the codebase (achievement badges, nav chevrons/pins, social/brand marks, stat icons, etc.) looked amateurish/"broken" — real icons from one real, large library, site-wide:
- **Generic/semantic icons**: `react-icons/pi` (Phosphor) — huge set, consistent single family, covers everything from UI chrome (`PiCaretDown`, `PiMagnifyingGlass`, `PiList`, `PiX`) to content icons (`PiTrophyFill`, `PiTShirt`, `PiShieldCheck`, `PiBuildingsFill`). Use the `Fill` variant for anything meant to read as a solid badge/mark; the unsuffixed (regular/outline) variant for thin UI chrome.
- **Brand/social logos**: `react-icons/fa6` (Font Awesome 6) — `FaFacebookF`, `FaInstagram`, `FaYoutube`, `FaWhatsapp`. Phosphor's own logo icons are not used, to keep brand marks visually "correct" per their actual guidelines rather than reinterpreted.
- Do not mix in a third icon family, and do not hand-draw a new inline SVG for a UI icon — Phosphor's catalog is large enough that there's almost always a real match. Pass `size` (not `width`/`height`) and a `className` carrying `text-accent`/`text-navy`/etc., same color rules as any other icon.

## Typography
- Headings: Playfair Display (serif) site-wide — set once via `--font-heading` in `globals.css`, applied through the `font-heading` utility / bare `h1`–`h6`. Do not mix in a second heading typeface.
- Body: Inter, 16–18px, `text-secondary` color, line-height ~1.6.
- Scale: h1 `text-4xl md:text-6xl`, h2 `text-3xl md:text-5xl`, h3 `text-xl md:text-2xl`, body `text-base md:text-lg`.

## Spacing
8-point scale. Section vertical padding: `py-16 md:py-24`. Container max-width `1280px` with `px-4 md:px-8` gutters.

## Signature Motifs (from approved mockups — reuse exactly, do not reinvent per page)
- **Badge logo** (`components/ui/Logo.tsx`): the real badge image (`public/logo-badge.png`, a genuinely transparent PNG — verified by checking alpha channel values directly, not assumed) rendered via `next/image`. Just `size` + `className` props — no `tone`, the image is a fixed-color raster, not a theme-driven SVG. Same file is `src/app/icon.png` (the favicon).
- **Wordmark lockup**: always pairs with the Logo — "The **PEACE** Group" (the word "PEACE" in `text-peace-red`, everything else in the surrounding text color) stacked above small-caps "Schools & Colleges" (`text-accent`, flanked by short accent rules). Used in both Header and Footer — keep them in sync if either changes; Footer's is `on-dark` so `peace-red`/`accent` resolve to the navy-safe variants automatically.
- **Gold diamond divider** (`components/ui/GoldDivider.tsx`): short accent rule — diamond — short accent rule, always `bg-accent` (no prop needed, the ancestor's `on-dark` decides). Sits under every major heading via `SectionHeading`. This is the site's primary "we designed this" signature — keep it consistent everywhere, including card internals (achievements).
- **Active nav underline**: current route gets a 2px `accent` bottom border on its label — see `DesktopNav.tsx`.
- **Stats band**: navy, not white, directly under the Hero (`on-dark`) — `accent` line-icon + serif number + uppercase label, divided by hairlines.
- **Card accent**: a short `accent` underline (`h-0.5 w-8 bg-accent`) beneath card titles (CampusCard, etc.) rather than a colored border.
- **News corner flag**: small navy (`on-dark`) triangular corner clipped over the card image, with an accent diamond dot.
- **Achievement badge**: circular navy badge (`on-dark`) with an accent line-icon (trophy / laurel / stars) above the headline — see `AchievementCard.tsx`.

## Component Rules
- Buttons: Primary = `gold` fill (deliberately not `accent` — see above), navy text, no heavy shadow, sharp-ish corners (`rounded-md`, not pill). Secondary = outline navy/white. Primary CTAs that "go somewhere new" (Apply Now, journey CTAs) carry a trailing `→`; in-page/secondary actions don't.
- Forms: use `components/forms/fields.tsx` (`TextField`, `SelectField`, `ChoiceField`). Label above the control, `text-secondary/50` border, `red` border + icon message on error, `(optional)` marked in the label instead of asterisks. Multi-step forms use a navy (`on-dark`) progress panel: a step list on desktop, a segmented bar on mobile.
- Cards: white bg, 1px `border` color border, minimal shadow (`shadow-sm` max), `rounded-lg` (not excessive), `accent` underline under the title — never a gradient or colored card background.
- No pastel gradients. The only gradient in the system is the navy-to-transparent hero scrim for text contrast — that's a legibility aid, not decoration, and should not be reused elsewhere.
- No generic 3-icon-grid AI look — every icon-bearing section pairs icons with the gold divider + serif heading motif above, not floating in isolation.
- Mega-menu: full-width panel under header, 4-column grid with `accent` pin icons (white panel bg), grouped by region, real links (no `href="#"`). Reuse the generic dropdown (`NavItem.panelTitle`/`viewAll`/`panelCols`/`showPin`/`showDescription`) for any new grouped nav item instead of hardcoding another panel — see `Student Life` in `data/nav.ts` for the non-campus pattern (description text instead of pins).
- Images: real PEACE photography, cropped free of poster frames and captions. `PlaceholderImage.tsx` is only for items with no real photo yet.
- Image viewer: `components/ui/Lightbox.tsx` for any photo people may want to see whole (gallery, uniforms). Tiles that open it are buttons with a magnifier icon. Never rely on hover alone to reveal content; most visitors are on phones.

## Loading and empty states
- **Loader** (`components/ui/LogoLoader.tsx`): the badge on a white circle, beating gently, with navy rings that glow outwards and fade. Use it as the Suspense fallback for a screen and in place of a list while it reloads. Buttons use the spinner below instead. It respects reduced motion. Its circles are the one exception to the no-round-shapes rule, with the icon circle below.
- **Busy buttons**: while a click is being handled the button is disabled, turns grey (`border` fill, `text-secondary` text) and shows a small ring before its text ("Saving..."). Use `loading` and `loadingLabel` on `Button`, or `components/ui/PendingButton.tsx` for buttons with their own style. Never write this by hand. Every button that sends something must use it.
- **Charts** (`components/portal/BarChart.tsx`, `TrendChart.tsx`, inside `ChartCard.tsx`): one series in solid `navy`, `navy-dark` on hover, thin bars with rounded ends, hairline `border` gridlines, text in the text colours. Every chart has "Show as a table" with the same numbers. No pies, gradients or colour-per-bar.
- **Empty state** (`components/portal/EmptyState.tsx`): a solid navy circle with an `accent` filled icon, "No Data Found" in Playfair bold, and a sentence saying why or what to do next.
- **Success messages** in the portal disappear after a minute or when the person types again (`useFadingState`, `usePortalForm`). Errors stay until the next try.

## Emails
All emails use `renderEmail` in `lib/email/template.ts`: white header with the badge and wordmark, navy title band with a gold top line, white body, `navy-dark` footer with head-office contact details. Same tokens and fonts as the site, with Georgia and Arial where an email app blocks web fonts (Gmail does). Add new emails through that template, not with their own layout.

## Accessibility (benchmarked against top-ranked university sites — see `deep-content-audit.md`)
- **Skip-to-content link**: first focusable element in `layout.tsx`, jumps to `<main id="main-content">`. Visually hidden until focused (`sr-only focus:not-sr-only`).
- **Visible focus states**: every interactive element gets an `accent` `outline` on `:focus-visible`, defined once globally in `globals.css` — do not add `outline-none` anywhere without replacing it with an equally visible on-brand alternative.
- Heading hierarchy must stay sequential per page (one `h1`, then `h2`s, then `h3`s — no skipped levels) — this is what lets the semantic structure double as a screen-reader table of contents, the single most-cited accessibility pattern across the benchmark sites.

## Do Not
- Do not introduce new colors outside the token table without updating this file first.
- Do not use rounded-full/pill buttons, heavy drop shadows, or gradient backgrounds.
- Do not let gold exceed ~10% of any viewport (accent only).
