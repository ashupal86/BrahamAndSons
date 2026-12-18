# Build spec v2 — reveal cards + drafting graphics (for Codex)

Same global rules as the other v2 specs: tokens only (no raw hex), no new dependencies, server components by default,
cacheComponents ON (no top-level runtime data outside Suspense), gate = `npm run lint && npx tsc --noEmit`, don't touch
jest.config.ts, don't edit docs/ AGENTS.md DESIGN.md, don't commit. Nothing wider than 360 px. No JS for any of this.

## Part A — "Our work" reveal cards (home page only)

New variant `variant="reveal"` on `ProjectCard` (`src/components/site/project-card.tsx`); the home "Our work" grid uses
it. /work, journal and services keep the current card.

Structure (whole card is one `<Link>`, accessible name = project title):
```
article.reveal-card  (aspect 4/5, overflow hidden, bg limewash, relative)
 ├─ .reveal-media    absolute inset-0, holds ContentImage fill; filter: grayscale(1)
 └─ .reveal-details  absolute bottom-0 inset-x-0, bg makrana, p-4/5: h3 title + TitleBlock compact
```
- **Rest state:** image black & white, no text visible (details `translateY(100%)`).
- **Hover / `:focus-visible` / `:focus-within`** (only inside `@media (hover: hover) and (pointer: fine)`):
  image goes to full colour (`grayscale(0)`) and the media layer slides up (`translateY(-<details height>)` — use a CSS
  var `--reveal-h: 7.5rem` set on the card and match details min-height to it); details slide in from the bottom
  (`translateY(0)`). 500 ms `cubic-bezier(.2,.7,.2,1)` on transform and filter. Hidden details must still be in the
  DOM (screen readers read title/location); not `display:none`.
- **Touch (`hover: none`)**: there is no hover, so don't hide information: details stay visible under the image
  (static block, not overlay) and the image turns from b/w to colour as the card scrolls into the middle of the screen
  via `animation-timeline: view(); animation-range: entry 40% cover 50%` inside `@supports (animation-timeline: view())`;
  without support → colour.
- **Reduced motion:** no slide; colour + details shown instantly on hover/focus (touch: colour, details visible).
- Focus ring visible on the link (outline-offset 4px).
- Tests: reveal card renders link to `/work/project/<slug>`, title in DOM, image present.

## Part B — Drafting graphics language (sitewide)

Direction: the firm is an architecture + build studio, so graphics are **architectural line drawings** — plans,
sections, elevations, dimension lines — never stock icons, blobs or gradients. All are hand-authored inline SVG:
`stroke="currentColor"`, `fill="none"`, stroke-width 1.25, `vector-effect="non-scaling-stroke"`, square caps,
`aria-hidden="true"`, `focusable="false"`. Colour via text tokens (teak on light, teak-light/stone on obsidian).
Put them in `src/components/graphics/` (one file per group, named exports). Keep each drawing simple (≤ 40 path
segments) and recognisable at 64–160 px.

### B1. Primitives (`graphics/drafting.tsx`)
- `DimensionLine` — horizontal line with 45° tick marks at both ends and short extension lines; optional centred
  label slot (`children`) in `tabular text-xs`. Use it as the rule under `SectionHeading` (replace the plain
  `border-b`) — label = none by default.
- `DraftingGrid` — absolutely positioned CSS background (not SVG): 24 px grid of 1px lines at 6% current colour plus
  every 5th line at 12%. Used as decoration behind `CtaBand` (obsidian, lines in makrana) and the hero obsidian panel.
- `NorthArrow` — small compass/north arrow (circle + arrow + "N"), 40 px. Used in footer next to the address.

### B2. Illustrations (`graphics/illustrations.tsx`)
| Name | Drawing | Used in |
|---|---|---|
| `CommercialArchitecture` | building elevation: 4-storey grid façade, entrance canopy, ground line | services (home list + /services) |
| `LuxuryInterior` | one-point perspective room: back wall, pendant lamp, armchair, rug outline | services |
| `DesignBuild` | wall section: footing, slab, beam, a dimension line on the side | services |
| `ProjectConsultancy` | floor plan: 3 rooms, door swings, a north arrow | services |
| `StepBrief` | notebook with a pencil sketch line | process step 1 |
| `StepConcept` | three overlapping material swatches | process step 2 |
| `StepDrawings` | sheet with plan + title block box | process step 3 |
| `StepBuild` | scaffold / brick courses with a trowel | process step 4 |
| `StepHandover` | door in frame with key | process step 5 |
| `ValueInnovation` | pendant lamp drawn as a section with light cone | values |
| `ValueDedication` | plumb bob hanging on a line against a wall | values |
| `ValueCraft` | dovetail joint | values |
| `DraftingTable` | angled drafting table with set-square | journal empty state, 404 |
| `SiteVisitPlan` | site plan outline with a location pin | contact page next to the form intro |
Map services by slug: `commercial-architecture`, `luxury-interior-design`, `design-and-build`,
`project-consultancy`; unknown slug → no illustration (CMS can add services).

### B3. Where they go
- **Home services list:** illustration (72 px, teak) left of each row on md+; above the title on mobile (48 px).
- **/services page:** same mapping, larger (120–160 px) beside each service block.
- **ProcessSteps** (home + studio): illustration (56 px) above each step title; step numbers stay.
- **New `Values` section** (`src/components/site/values.tsx`), on home after ProcessSteps and on /studio-profile after
  stats. h2 "What we stand for", 3 columns md+ (stack on mobile), each: illustration 96 px, h3, one sentence:
  - Innovation — "We test layouts, light and materials in 3D before anything is built, so surprises happen on screen, not on site."
  - Dedication — "One team owns your project from the first sketch to the last fixture, and stays reachable after handover."
  - Craft — "Our joinery and finishing crews work to the drawing, millimetre by millimetre."
- **CtaBand:** `DraftingGrid` behind content + `DimensionLine` above the title (teak-light).
- **Hero obsidian panel:** `DraftingGrid` at low opacity; nothing over the photo.
- **Journal empty state:** `DraftingTable` (160 px) above "Stories are on the way".
- **Contact:** `SiteVisitPlan` (120 px) in the intro column on md+.
- **Footer:** `NorthArrow` beside the address.
- **Not found page** (`src/app/(site)/not-found.tsx`, create if missing): `DraftingTable`, h1 "This page isn't on the
  drawings", link "Back to home" + "See our work".

### B4. Motion (one moment only)
Illustrations draw on once when they enter the viewport: `stroke-dasharray: 1; stroke-dashoffset: 1 → 0` with
`pathLength="1"` on every path, CSS `animation-timeline: view(); animation-range: entry 0% entry 60%` inside
`@supports (animation-timeline: view())`. No support or reduced motion → drawn statically. No JS.

## Tests
- `graphics.test.tsx`: each illustration renders an `svg` with `aria-hidden="true"` and every `path` has
  `pathLength="1"`; service mapping returns a component for the 4 seed slugs and null for unknown.
- `values.test.tsx`: renders 3 h3s and the copy above.
- Update existing tests whose markup changes.

Report files changed, tests added/updated, lint/tsc results, any deviation and why.
