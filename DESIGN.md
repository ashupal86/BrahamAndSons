# DESIGN.md — Braham & Sons design system

Status: **v2: three directions (A/B/C) for iteration.** The developer (ashupal86) picks the direction and the client approves the Stitch prototype (`docs/design/stitch-brief.md`). Shared foundations apply to every direction. No UI code until a direction and screen are approved.

## Brief

- **Subject:** an architecture + design-and-build firm in Greater Noida doing commercial buildings, offices, cafés/restaurants and luxury homes across Delhi NCR and India.
- **Audience:** business owners and developers commissioning a commercial fit-out; affluent homeowners in NCR. Most arrive on a phone from Google or WhatsApp.
- **Primary job of the site:** prove the work (photos + facts) and get a consultation request. Everything else is secondary.
- **Second job:** let the client publish a new project from their phone in minutes.

## Shared concept

Every direction keeps three ideas:
- **Title block:** each project has a block with location, typology, area (sq ft), year and scope, set like the corner block of a drawing sheet. It carries real information and is the signature structural element in all directions.
- **One scroll story, on the home page only:** a pinned, scroll-scrubbed sequence that tells how a space is made (it differs per direction, see below). The rest of the site is quiet: large photographs, disciplined type, motion only in response to the user.
- **Performance is part of the design:** the story's first frame is the LCP image, and is server-rendered. The animation and any 3D load after it.

## Directions

Research behind these: `docs/audit/design-research-v2.md`. Each direction has its own palette, hero display face and scroll story. Layout, components, CMS model and performance rules are shared.

### A — Drawing set (Kota & brass)
For a firm that wants to be read as precise and technical, across commercial and residential work.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#1E2524` | Body text, primary buttons |
| `kota` | `#33403E` | Dark sections, footer, title-block rules |
| `jaali` | `#F7F7F4` | Page background |
| `lime` | `#E4E5E0` | Alternate sections, image placeholders |
| `brass` | `#B08A3E` | Rules, focus ring, display accents ≥ 24 px only (3.0:1) |
| `brass-text` | `#7A5B1F` | Brass as text or links on light backgrounds (5.9:1) |
| `muted` | `#5B6664` | Secondary text, captions |

- **Hero display face:** Clash Display (Fontshare, ITF FFL), weight 500 only, hero line and project titles only.
- **Scroll story, "plan to room":**
  1. The hero opens on a thin floor plan of a real project (SVG, GSAP DrawSVG drawing the lines).
  2. On scroll, the walls extrude in isometric (SVG transforms, no WebGL).
  3. The finished photograph then resolves over the drawing.
  4. The story unpins into a horizontal, pinned gallery of selected work, each item with its title block.
- **3D:** none. All vector, around 30 KB.

### B — Stone & light (Makrana & teak)
A quiet gallery for luxury residential and hospitality work. The photos do all the talking.

| Token | Hex | Use |
|---|---|---|
| `charcoal` | `#28282A` | Text, primary buttons (13.5:1) |
| `makrana` | `#F5F5F0` | Page background (cool marble white, not cream) |
| `limewash` | `#E9E7E1` | Alternate sections, placeholders |
| `shadow` | `#5A5753` | Secondary text (6.6:1) |
| `oak` | `#6E5639` | Links, small accents as text (6.3:1) |
| `teak` | `#C07A52` | Large accents ≥ 24 px, rules only (3.1:1) |

- **Hero display face:** Gambetta (Fontshare serif, ITF FFL), weight 400, used only for the hero line and project titles. The cool makrana ground and the absence of terracotta keep it away from the generic cream-and-serif look.
- **Scroll story, "a day in one room":**
  1. One flagship interior is pinned full-bleed.
  2. Scrolling scrubs the light from morning to night: 4 to 5 graded photographs of the same frame cross-fade on a `<canvas>`, AVIF, chunk-loaded.
  3. Short captions name the materials (Makrana floor, teak joinery, lime plaster) as the light changes.
- **3D (optional, desktop only):** a gaussian-splat walk-through of the flagship room (Spark, `.spz` under 15 MB, desktop, after the user taps "Walk through"). Never loads on mobile.

### C — Built (steel, timber & corten)
For commercial clients (developers, corporate fit-outs, restaurants). Shows scale and delivery.

| Token | Hex | Use |
|---|---|---|
| `structural` | `#121E26` | Page background for the story and dark sections |
| `pine` | `#283635` | Secondary dark surface |
| `bone` | `#F1EEE9` | Text on dark (14.6:1), light-section background |
| `concrete` | `#A9A49C` | Secondary text on dark (6.8:1) |
| `corten` | `#B8643F` | Large accents on structural ≥ 24 px (4.0:1) |
| `corten-text` | `#8E4A2E` | Corten as text on bone (5.7:1) |

- **Hero display face:** Cabinet Grotesk (Fontshare, ITF FFL), weight 800, tight tracking, used only for the hero line and the stats.
- **Scroll story, "floor by floor":**
  1. A massing model of a commercial building assembles storey by storey as the user scrolls (R3F, flat-shaded with baked light, glTF + Meshopt + KTX2, under 1.5 MB).
  2. Each storey that lands reveals one real fact: projects delivered, sq ft designed, cities, years.
- **Mobile and reduced motion:** the same story as 6 pre-rendered AVIF frames scrubbed on a canvas (under 600 KB in total).

## Typography (shared system)

| Role | Face | Notes |
|---|---|---|
| Hero display (per direction) | Clash Display / Gambetta / Cabinet Grotesk | Self-hosted with `next/font/local`, one weight, Latin subset, `display: swap`. Only on the hero line and project titles. |
| Everything else | **System UI stack**: `-apple-system, BlinkMacSystemFont, "Switzer", system-ui, sans-serif` | Renders San Francisco (SF Pro) on macOS and iOS. Switzer (Fontshare) is self-hosted with `preload: false`, so only non-Apple devices download it. |

- **Why SF is not self-hosted:** Apple's SF licence allows it only for UI mock-ups, not as a web font. The `-apple-system` stack is the licensed way to use it.
- **Fonts allowed:** Fontshare (ITF FFL) and SIL OFL fonts only, and no Pangram Pangram fonts without a paid web licence. Every font is self-hosted with no runtime CDN.
- **Type scale:**
  - Display: 40 → 96 px, line-height 1.0, tracking −0.02em.
  - H2: 28 → 44 px, line-height 1.1.
  - H3: 20 → 24 px.
  - Body: 17 → 18 px, line-height 1.6, max 68ch.
  - Title-block label: 13 px, weight 500, sentence case, muted. Title-block value: 15 px, tabular figures.
- **Typographic rules:**
  - Sentence case everywhere.
  - No all-caps eyebrows, and no single accented word in a headline.
  - Indian number grouping via `Intl.NumberFormat('en-IN')`, e.g. `1,34,000 sq ft`.

### In the Stitch prototype
Stitch only offers its own font list, so the prototype uses stand-ins. The real faces are used in code.

| Real face | Stitch stand-in |
|---|---|
| SF / system stack | `INTER` |
| Clash Display (A) | `SYNE` |
| Gambetta (B) | `LIBRE_CASLON_TEXT` |
| Cabinet Grotesk (C) | `BRICOLAGE_GROTESQUE` |

## Layout

- 12-column grid, max width 1320 px, gutters 24 px (mobile 16 px, 4 columns). Left-aligned text throughout; nothing centred except the single-line CTA band.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 72, 112. Section padding 72 mobile / 112 desktop.
- Radius: **0 on photographs** (they are the work, shown like prints), 2 px on inputs and buttons. Hierarchy comes from size and space, not cards.
- Images keep their real aspect ratio from the CMS (no forced square crops); hotspot set by the client in the CMS controls crops where a ratio is required.

### Home

```
┌────────────────────────────────────────────────────────────┐
│ Braham & Sons            Work  Services  Studio  Contact   │  sticky, 64px, page bg, hairline bottom
├────────────────────────────────────────────────────────────┤
│                                                            │
│   [ scroll story — first frame is the LCP image ]         │  pinned; story differs per direction
│                                                            │
│  Commercial spaces and interiors,                          │  display, bottom-left over a
│  designed and built across India.                          │  dark scrim (no gradient wash)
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
│ Tell us about your space  → short form (name, phone,       │  dark section
│ project type, city, budget, message) + WhatsApp button     │
├────────────────────────────────────────────────────────────┤
│ Footer: address, phone, email, map link, socials, services │
└────────────────────────────────────────────────────────────┘
```

### Work (portfolio index) — `/work`, `/work/[typology]`

```
Work
[All] [Homes] [Offices] [Cafés & restaurants] [Commercial]     ← real links (crawlable URLs), accent underline on active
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
| Button | Primary: text-colour bg / page-bg text. Secondary: 1px outline. 48 px min height. Label says what happens ("Request a consultation", "Send enquiry"). No trailing arrows. |
| TitleBlock | `<dl>` with label/value rows, hairline frame in the direction's dark tone. Used on project cards (compact, one line) and project pages (full). |
| ProjectImage | Wraps `next/image`/CMS URL builder: `sizes`, AVIF/WebP, LQIP blur, required `alt`, natural ratio. |
| FilterNav | `<nav>` of links; `aria-current="page"` on active. |
| Lightbox | Native `<dialog>`, arrow keys + swipe, focus trapped, Esc closes. Loads full-size image only when opened. |
| EnquiryForm | Labelled inputs, inline errors in `error` colour with text, server action, honeypot + rate limit. Success: "Enquiry sent. We'll call you within one working day." |
| WhatsAppButton | Fixed bottom-right on mobile, accessible name "Chat on WhatsApp", 56 px target. |

## Rendering and motion architecture (shared)

**Server first.** Pages are React Server Components that fetch from Sanity, cached with `cacheComponents` / `"use cache"` and tag-revalidated by a Sanity webhook.
The HTML contains all text, title blocks, stats and the story's first frame as an `<Image preload>`. Crawlers and slow phones get the full story as static content.

**Client islands, smallest first.**

| Island | Library | Loads |
|---|---|---|
| UI response motion: menu, filters, lightbox, form states | Motion (`motion/react` with `LazyMotion` + `domAnimation`) | With the page (small) |
| Scroll story: pinning, scrubbing, SplitText for the hero line | GSAP 3.15 + ScrollTrigger (+ DrawSVG for A), via `useGSAP()` from `@gsap/react` | `next/dynamic` after LCP, when the story is near the viewport |
| Smooth scroll | Lenis, only for `pointer: fine` and no reduced motion, synced to ScrollTrigger | Desktop only |
| 3D (C, optional B) | R3F 9 + drei (`frameloop="demand"`, `dpr={[1, 2]}`), or Spark for splats | `next/dynamic({ ssr: false })`, only if WebGL2 is available, `!navigator.connection?.saveData` and the device has ≥ 4 cores; otherwise frame-sequence fallback |

**Rules:**
- GSAP owns scroll-linked timelines and Motion owns UI state transitions. Never both on the same element.
- `prefers-reduced-motion: reduce` means no pinning, no scrubbing and no 3D: the story renders as a static, stacked sequence of its frames and captions.
- Nothing animates on load except the hero line (one SplitText reveal, ≤ 800 ms). No fade-in on every section, no hover zoom on every card, no count-up numbers.
- Budgets (mobile):
  - First load JS ≤ 150 KB gzip before story and 3D chunks.
  - Story chunk ≤ 60 KB.
  - 3D assets ≤ 1.5 MB (C) and only on capable devices.
  - Total home load before interaction < 1 MB.
  - LCP < 2.5 s, CLS < 0.05, INP < 200 ms.
- 3D asset pipeline (architect to web):
  1. Export from SketchUp or Revit and clean it up in Blender.
  2. Bake the lighting.
  3. Export as `.glb`.
  4. Compress with `gltf-transform` (Meshopt + KTX2).
  5. Upload to Sanity as a file, with a poster image as the required fallback.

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

- Black + gold "luxury" (the current site and most competitors) is dropped in every direction. The palettes come from materials the firm builds with: Kota, Makrana, teak, corten.
- B uses a serif on a light ground, so it deliberately avoids warm cream and terracotta (the generic AI look): cool Makrana white and teak instead.
- C is dark, but its accent is a muted corten rather than an acid colour, and the dark ground exists for the 3D story, not for mood.
- Each direction has exactly one memorable moment (its scroll story). Everything else stays quiet.
- Numbering is used only for "How a project runs", which is a real sequence.

## Open questions for the client
1. Permission to show DLF, Tata, Bikanerwala names, logos and testimonials.
2. Phone number, full address, year founded, and real stats to publish.
3. 8 to 12 strongest projects with original photos for launch. For B: one room photographed at 4 to 5 times of day from a fixed tripod. For C: a SketchUp or Revit model of one commercial building.
