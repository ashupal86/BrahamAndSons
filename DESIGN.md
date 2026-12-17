# DESIGN.md — Braham & Sons design system

Status: **v1, set by the developer.** The client approves via the Stitch prototype (`docs/design/stitch-brief.md`). No UI code until the relevant screen is approved.

## Brief

- **Subject:** an architecture + design-and-build firm in Greater Noida doing commercial buildings, offices, cafés/restaurants and luxury homes across Delhi NCR and India.
- **Audience:** business owners and developers commissioning a commercial fit-out; affluent homeowners in NCR. Most arrive on a phone from Google or WhatsApp.
- **Primary job of the site:** prove the work (photos + facts) and get a consultation request. Everything else is secondary.
- **Second job:** let the client publish a new project from their phone in minutes.

## Concept — "Drawing set"

Architects hand clients a drawing set: plans, a title block with the facts, then the built result. The site borrows that
vocabulary instead of generic "luxury" gold-on-black:

- Every project carries a **title block** — location, typology, area (sq ft), year, scope — set like the corner block of a drawing sheet. It is real information, not decoration.
- The one memorable moment: on the home page the hero photograph **resolves from a thin line drawing** of the same space (an SVG plan/elevation traced in the CMS, or a generic plan fallback). The drawing is a few KB and doubles as the loading placeholder, so the motion *is* the performance strategy. It runs once, ~1.2 s, and is skipped under `prefers-reduced-motion`.
- Everything else is quiet: photos large, type disciplined, no scroll-triggered fade-ins on every section, no hover zoom on every card.

## Colour — "Kota & brass"

Taken from Indian building materials: Kota stone floors, lime-washed walls, brass hardware. Evolves the current gold/black brand into something calmer that lets photography carry the colour.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#1E2524` | Body text, primary buttons |
| `kota` | `#33403E` | Dark sections, footer, title-block rules |
| `jaali` | `#F7F7F4` | Page background |
| `lime` | `#E4E5E0` | Alternate section background, image placeholders |
| `brass` | `#B08A3E` | Hairline rules, active filter underline, focus ring, large display accents only |
| `brass-text` | `#7A5B1F` | Brass when used as text/links on light backgrounds |
| `muted` | `#5B6664` | Secondary text, captions, title-block labels |
| `error` | `#A3322A` | Form errors only |

Contrast (WCAG): ink/jaali 14.5 · kota/jaali 10.1 · muted/jaali 5.5 · brass-text/jaali 5.9 · jaali/kota 10.1.
**Rule:** `brass` (#B08A3E) is 3.0:1 on light and 3.4:1 on kota — never body text; only rules, focus rings, icons ≥ 24 px, or text ≥ 24 px bold.
No gradients. No tinted shadows. Photos provide all the warmth.

## Typography

One variable family, self-hosted with `next/font/google`: **Archivo** (weights 400–700, width axis 62–125).
The width axis gives two voices from one file: expanded for display (reads like architectural lettering), normal for text.

| Role | Setting | Size (mobile → desktop) |
|---|---|---|
| Display (hero, project titles) | Archivo wdth 125, wght 600, tracking −0.02em, line-height 1.0 | 40 → 88 px |
| H2 | wdth 112, wght 600, lh 1.1 | 28 → 44 px |
| H3 | wdth 100, wght 600, lh 1.2 | 20 → 24 px |
| Body | wdth 100, wght 400, lh 1.6 | 17 → 18 px, max 68ch |
| Title-block label | wdth 100, wght 500, 13 px, sentence case, `muted` | — |
| Title-block value | wdth 100, wght 400, 15 px, tabular figures | — |

Scale ratio ≈ 1.333 (perfect fourth). Sentence case everywhere — no all-caps labels, no single-word colour accents in headlines, no script font.
Numbers (sq ft, years, ₹ budgets) use `font-variant-numeric: tabular-nums` and Indian grouping (`1,34,000 sq ft`) via `Intl.NumberFormat('en-IN')`.

## Layout

- 12-column grid, max width 1320 px, gutters 24 px (mobile 16 px, 4 columns). Left-aligned text throughout; nothing centred except the single-line CTA band.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 72, 112. Section padding 72 mobile / 112 desktop.
- Radius: **0 on photographs** (they are the work, shown like prints), 2 px on inputs and buttons. Hierarchy comes from size and space, not cards.
- Images keep their real aspect ratio from the CMS (no forced square crops); hotspot set by the client in the CMS controls crops where a ratio is required.

### Home

```
┌────────────────────────────────────────────────────────────┐
│ Braham & Sons            Work  Services  Studio  Contact   │  sticky, 64px, jaali, hairline bottom
├────────────────────────────────────────────────────────────┤
│                                                            │
│   [ full-bleed hero photo — resolves from line drawing ]   │  100svh−64, one image, preload
│                                                            │
│  Commercial spaces and interiors,                          │  display, bottom-left over a
│  designed and built across India.                          │  kota scrim (no gradient wash)
│  [Request a consultation]  [See the work]                  │
├────────────────────────────────────────────────────────────┤
│ 120+ projects   1,34,000 sq ft   15 cities   since 20XX    │  one row, server-rendered numbers from CMS
├────────────────────────────────────────────────────────────┤
│ Selected work                                   All work   │
│ ┌──────────────────────────┐ ┌───────────┐                 │  asymmetric 7/5 then 5/7 columns,
│ │  featured project 1       │ │ project 2 │                 │  each with a mini title block under:
│ └──────────────────────────┘ └───────────┘                 │  "Corporate office · Noida · 5,000 sq ft"
│ ┌───────────┐ ┌──────────────────────────┐                 │
│ │ project 3 │ │  project 4                │                 │
├────────────────────────────────────────────────────────────┤
│ What we do  (4 services, two-column list, text only)       │  lime background
├────────────────────────────────────────────────────────────┤
│ How a project runs: 1 Brief → 2 Concept → 3 Drawings →     │  numbered: a real sequence
│ 4 Build → 5 Handover                                        │
├────────────────────────────────────────────────────────────┤
│ Founder: photo 5 cols + short statement 7 cols             │
├────────────────────────────────────────────────────────────┤
│ Clients (logos, greyscale SVG, only with permission)       │
│ Testimonials (2–3, real names + project link)              │
├────────────────────────────────────────────────────────────┤
│ Tell us about your space  → short form (name, phone,       │  kota background
│ project type, city, budget, message) + WhatsApp button     │
├────────────────────────────────────────────────────────────┤
│ Footer: address, phone, email, map link, socials, services │
└────────────────────────────────────────────────────────────┘
```

### Work (portfolio index) — `/work`, `/work/[typology]`

```
Work
[All] [Homes] [Offices] [Cafés & restaurants] [Commercial]     ← real links (crawlable URLs), brass underline on active
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ cover photo     │ │                │ │                │      3 cols desktop / 2 tablet / 1 mobile
└────────────────┘ └────────────────┘ └────────────────┘      natural aspect, aligned to top
Project name                                                   H3
Office · Noida · 5,000 sq ft · 2025                            muted
```
Filters are routes, not JS toggles, so each typology page ranks ("office interior designers Noida").

### Project — `/work/[slug]`

```
[ lead photo, full-bleed ]
Project name                                  ┌──────────────── title block ─┐
Two-sentence summary of the brief.            │ Client     DLF (if allowed)  │
                                              │ Location   Gurgaon           │
                                              │ Typology   Corporate office  │
                                              │ Area       5,000 sq ft       │
                                              │ Year       2025              │
                                              │ Scope      Design & build    │
                                              └──────────────────────────────┘
Narrative (brief → approach → outcome), 68ch max
Image sequence: full-width / pair / full-width rhythm, tap opens lightbox (native <dialog>)
Next project →  (large, with cover)
[Request a consultation for a similar space]
```

### Other screens
- **Services** `/services/[slug]`: one page per service with related projects (SEO landing pages).
- **Studio** `/studio-about`: founder, team, process, cities served. (`/studio` path is reserved for the CMS.)
- **Contact** `/contact`: form, phone, WhatsApp, address with static map image (no embedded Google Maps iframe on load).

## Components

| Component | Notes |
|---|---|
| Button | Primary: ink bg / jaali text. Secondary: 1px ink outline. 48 px min height. Label says what happens ("Request a consultation", "Send enquiry"). No trailing arrows. |
| TitleBlock | `<dl>` with label/value rows, kota hairline frame. Used on project cards (compact, one line) and project pages (full). |
| ProjectImage | Wraps `next/image`/CMS URL builder: `sizes`, AVIF/WebP, LQIP blur, required `alt`, natural ratio. |
| FilterNav | `<nav>` of links; `aria-current="page"` on active. |
| Lightbox | Native `<dialog>`, arrow keys + swipe, focus trapped, Esc closes. Loads full-size image only when opened. |
| EnquiryForm | Labelled inputs, inline errors in `error` colour with text, server action, honeypot + rate limit. Success: "Enquiry sent. We'll call you within one working day." |
| WhatsAppButton | Fixed bottom-right on mobile, accessible name "Chat on WhatsApp", 56 px target. |

## Motion

- One orchestrated moment: hero line-drawing → photo (stroke draw 800 ms, photo fade 400 ms). Nothing else animates on load.
- Response motion only: lightbox open/close (200 ms), menu open, form submit state.
- `prefers-reduced-motion: reduce` → no drawing animation, photo shown directly.
- No scroll-jacking, no parallax, no counters that count up from 0.

## Imagery rules (performance budget)

- Client uploads originals (any size) to the CMS; the CMS image CDN serves resized AVIF/WebP.
- Hero ≤ 200 KB at 1600 w; grid thumbnails ≤ 60 KB; project page images ≤ 250 KB at 1920 w.
- Initial home load < 1 MB total. Only the hero image uses `preload`.
- No autoplay video on mobile. Optional desktop hero video ≤ 1.5 MB, poster-first, after LCP.
- Logos as SVG.

## CMS editing experience (client side)

The client should only ever see plain fields, in this order:
**Project:** title · cover photo (with hotspot) · gallery (drag to reorder, alt text required per photo) · typology (dropdown) · location · area (sq ft) · year · client name + "show client name publicly" toggle · scope · short summary · story · featured on home (toggle).
Plus singletons for **Site settings** (phone, WhatsApp, email, address, stats), **Services**, **Testimonials**, **Clients**.
Publishing a project rebuilds only that page (on-demand revalidation via webhook) — live in under a minute.

## Self-review against generic defaults

Changes made from my first pass and why:
- Dropped black + gold "luxury" (the current site and every competitor) → Kota/lime/brass, drawn from the materials the firm actually builds with.
- Dropped Poppins + script font → one variable family using the width axis, so display type feels like drafting lettering without a second download.
- Replaced card grids with drop shadows → unframed photographs with title blocks; the title block is the signature structural element and carries real data.
- Removed count-up stats and fade-in-on-scroll everywhere → static server-rendered numbers; one hero motion that is also the image placeholder.
- Numbering used only for the five-step process, which is an actual sequence.

## Open questions for the client
1. Approve palette and type direction (or keep closer to the existing gold/black?).
2. Permission to show DLF, Tata, Bikanerwala names/logos/testimonials.
3. Phone number, full address, year founded, and real stats to publish.
4. 8–12 strongest projects with original photos for launch.
