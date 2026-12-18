# DESIGN.md — Braham & Sons design system (v2)

Status: **v2, set by the developer on branch `v2`, 2026-12-18.** v1 (direction B as built, plus Stitch rounds 1–4) is frozen
at tag/branch `v1`; read it there with `git show v1:DESIGN.md`. The client approves v2 from the Stitch prototype
(`docs/design/stitch-brief-v2.md`). No UI code for a screen until that screen is approved.

Research behind v2: `docs/audit/design-research-v2-references.md` (owner's references architectsatelier.net and
rafainterior.in, plus Essentia, Flipspaces, Space Matrix, Talati & Partners, and PDA / MERSI / OH Architecture for motion).

## Brief

- **Subject:** a design-and-build firm in Greater Noida: commercial buildings, offices, cafés/restaurants and luxury homes across Delhi NCR.
- **Audience:** business owners and developers commissioning a fit-out; affluent NCR homeowners. Most arrive on a phone from Google or WhatsApp and would rather call than type.
- **Primary job:** prove the work (photos + facts) and turn the visit into a call, a WhatsApp message or an enquiry.
- **Second job:** the client publishes a new project from their phone in minutes (Sanity).

## What v2 changes from v1

| v1 problem (owner feedback) | v2 answer |
|---|---|
| Weak CTA | One primary action, **"Get a free quote"**, in the header at all times, the hero, a mid-page band, every project page and a sticky mobile bar. Call and WhatsApp are always one tap away. |
| Home page repeated itself (same photo in hero, grid and story) | Every section has one job and its own photos. A photo appears once per page. |
| No client proof | Client logo strip, full colour, continuous, pauses on hover; stats in the HTML; named testimonials. |
| No brand mark | The real logo (skyline mark + BRAHAM&SONS wordmark), files in `brahmansons-website/public/brand/`. |
| Hero form crowded the photo | **No form in the hero.** Hero = headline + buttons. The form lives at the end of the page and on `/contact`. |

What we deliberately do **not** take from the references: hero sliders/carousels, count-up numbers, odd inflated counters
("987 clients"), autoplay video, preloaders, custom cursors, Gmail addresses, icon-in-circle service cards.

## Palette — "Makrana & obsidian"

Light page, dark stamp. The logo is white-on-black, so dark appears as solid **bands** (header badge on scroll, CTA band,
enquiry section, footer), never as the whole page, which would crush the detail in interior photos.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `obsidian` | `#18181A` | Text, primary buttons, dark bands, logo ground | 16.2:1 on makrana |
| `makrana` | `#F5F5F0` | Page background; text on dark bands | 16.2:1 on obsidian |
| `limewash` | `#E9E7E1` | Alternate sections, image placeholders | obsidian 14.3:1 |
| `shadow` | `#5A5753` | Secondary text, title-block labels | 6.6:1 on makrana, 5.8:1 on limewash |
| `teak` | `#8A4F2E` | Links, active nav underline, small accents as text | 5.9:1 on makrana |
| `teak-light` | `#D4956E` | Links and accents on dark bands only | 7.0:1 on obsidian |
| `stone` | `#A8A49E` | Secondary text on dark bands | 7.2:1 on obsidian |
| `error` | `#A3322A` | Form errors (always with text) | 6.4:1 on makrana |

Rules: teak is an accent, not a fill; at most one teak element per viewport. No gradients, no gold, no cream (#F4F1EA family).

## Typography

| Role | Face | Where |
|---|---|---|
| Display | **Gambetta** (Fontshare, ITF FFL), 400, self-hosted | Hero headline, section headings, project titles, stat numbers |
| Brand wordmark | The logo artwork (geometric wide sans) | Header/footer only — never re-typeset |
| Text | System stack `-apple-system, BlinkMacSystemFont, "Switzer", system-ui, sans-serif` (SF Pro on Apple devices; Switzer self-hosted, `preload: false`) | Everything else |

- SF Pro is never self-hosted (Apple's licence allows mock-ups only); `-apple-system` is the licensed route.
- Scale: display 44 → 104 px (lh 1.0, −0.02em); H2 30 → 48 px (lh 1.1); H3 20 → 24; body 17 → 18 (lh 1.6, ≤ 68ch); label 13 px.
- **Every** section heading uses the display face (v1 mixed serif and sans headings — not allowed).
- Sentence case; no all-caps eyebrows; no single accented word in a headline; Indian digit grouping (`1,34,000 sq ft`).
- Stitch stand-ins: Gambetta → `LIBRE_CASLON_TEXT`, system/Switzer → `INTER`.

## CTA system

| Label | Style | Where | Goes to |
|---|---|---|---|
| **Get a free quote** | Primary: obsidian fill, makrana text, 52 px, 2 px radius | Header (always), hero, mid-page band, services, project pages, mobile sticky bar | `/contact#enquiry` (or the page's own enquiry section) |
| **Call +91 89203 72862** | Secondary: 1 px obsidian outline | Hero, CTA bands, contact | `tel:` |
| **Chat on WhatsApp** | Text link with WhatsApp glyph; floating 56 px button on desktop | Bands, float | `wa.me` with prefilled text |
| **Book a site visit** | Secondary | Services pages, project pages | Contact form with "Site visit" preselected |
| **Request a quote for a similar space** | Primary | End of each project page | Contact form with the project's typology preselected |
| **Send enquiry** | Primary | The form itself | Server action → "Enquiry sent. We'll call you within one working day." |

Header: logo left · Work, Services, Studio, Journal · phone number (desktop) · **Get a free quote**. Sticky; on scroll
it condenses to 56 px. Mobile: logo mark + wordmark, "Get quote" button, menu; bottom sticky bar **Call | Get a free quote**
(replaces the floating WhatsApp button on mobile).

## Layout

- 12-col grid, max 1320 px, gutters 24 (mobile 16, 4 cols). Left-aligned; only CTA bands are centred.
- Spacing (px): 4 8 12 16 24 32 48 72 112. Section padding 72 mobile / 112 desktop.
- Radius: 0 on photographs; 2 px on buttons and inputs. Hierarchy from size and space, not cards or shadows.
- **Title block** (signature element): project facts as label/value rows in a 1 px obsidian frame, like the corner block of a drawing sheet.

### Home (top to bottom)

```
┌ header ─ logo · Work Services Studio Journal · +91 89203 72862 · [Get a free quote] ┐
│ HERO (100svh−64): full-bleed photo of one flagship project, obsidian scrim at the     │
│ bottom-left only. Display headline "Offices, cafés and homes, designed and built by   │
│ one team." · subline "Design, civil work, joinery and handover across Delhi NCR —     │
│ one contract, one timeline." · [Get a free quote] [Call +91 89203 72862]              │
│ "We call back within one working day."   — no form, no slider                         │
├ PROOF ─ 4 stats in one row, display numerals: 120+ projects · 1,34,000 sq ft ·        │
│ 15 cities · 98% would hire us again — then the client logo strip (marquee)            │
├ STORY "We design. We build. We deliver." (the logo's tagline) ─ pinned on desktop,    │
│ 3 beats, each its own photo + one sentence; stacked cards on mobile                   │
├ SELECTED WORK ─ asymmetric 7/5 then 5/7 grid, 4 projects, mini title block under each │
│ · link "See all projects"                                                             │
├ CTA BAND (obsidian) ─ "Have a site and a deadline?" [Get a free quote] · Call ·       │
│ Chat on WhatsApp                                                                      │
├ SERVICES ─ 4 rows (Commercial architecture, Luxury interiors, Design & build,         │
│ Project consultancy), each with one line and "Book a site visit" on hover/focus       │
├ HOW A PROJECT RUNS ─ numbered 1–5 (a real sequence): Brief → Concept → Drawings →     │
│ Build → Handover                                                                      │
├ FOUNDER ─ photo + real bio, Dhirendra Kumar Thakur, Founder & Principal Architect     │
├ TESTIMONIALS ─ 3 real quotes (DLF, Tata, Bikanerwala teams)                            │
├ ENQUIRY (limewash) ─ "Tell us about your space" + form (name, mobile, project type,   │
│ city, budget, message) + contact column (phone, WhatsApp, email, Greater Noida)       │
└ FOOTER (obsidian) ─ light logo, tagline, links, newsletter, contact                   ┘
```

### Work — `/work`, `/work/[typology]`
Heading + typology filter as links (All, Offices, Homes, Cafés & restaurants, Commercial; teak underline on active).
3/2/1-col grid of covers at natural ratio, each with title and mini title block. A CTA band closes the page.

### Project — `/work/[slug]`
Breadcrumb · title · one-line brief · full-bleed cover · title block (location, type, area, year, scope) beside
"Design approach" · optional material palette swatches · gallery in a full / pair / full rhythm with lightbox ·
captions where given · "Download the project brochure (PDF)" when the CMS has one · CTA band
"Planning a space like this?" [Request a quote for a similar space] · next project.

### Other screens
Services (one page per service, related projects, Book a site visit) · Studio (founder, process, cities) ·
Contact (form, phone, WhatsApp, email, static map image).

## Motion

One signature moment (the tagline story); everything else is quiet or answers the user.

| Moment | Desktop | Mobile / reduced motion |
|---|---|---|
| Hero | Headline lines rise once (GSAP SplitText, ≤ 700 ms); photo is the server-rendered LCP image, never hidden | Instant render |
| Story | GSAP ScrollTrigger pin, scrub 0.6, three photos cross-fade with their sentence | Stacked cards, normal scroll |
| Image reveal | Motion `whileInView`, once, opacity + 8 px | None |
| Logo strip | CSS keyframes loop, pauses on hover/focus, 0 KB JS | Static row |
| Stats | Final numbers in HTML; no count-up | Same |
| Project hover | `scale(1.02)` inside the frame, 500 ms, `(hover: hover)` only | Tap |
| Header | Condenses on scroll | Same |

Libraries: GSAP owns scroll timelines, Motion owns UI state (menu, filters, lightbox, form). Never both on one element.
Lenis smooth scroll desktop-only. 3D (R3F or splat viewer) only behind an explicit "Walk through" tap on capable desktops.

## Performance budget

First-load JS ≤ 150 KB gzip; story chunk ≤ 60 KB after LCP; home < 1 MB before interaction; LCP < 2.5 s, CLS < 0.05,
INP < 200 ms on mobile 4G. Images via the CMS CDN (AVIF/WebP, LQIP); hero ≤ 200 KB at 1600 w; grid ≤ 60 KB; only the hero
image uses `preload`.

## CMS editing (client side)

Project: title · cover (hotspot) · gallery (reorder, alt required) · typology · location · area · year · client + "show
publicly" · scope · summary · story · brochure PDF (optional) · featured toggle. Singletons: Site settings (phone,
WhatsApp, email, address, stats), Services, Testimonials, Clients (logo + name + permission toggle).

## Self-review against generic defaults

- No black-and-gold, no cream-and-terracotta: Makrana white and obsidian come from the logo and the stone the firm uses.
- Dark is structural (bands that frame CTAs and the logo), not mood.
- One bold moment (the tagline story); numbering only where it is a real sequence (how a project runs).
- CTAs say what happens; one primary label site-wide.
