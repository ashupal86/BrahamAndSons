# Build spec v2 — dual-tone sections + line-only logo (for Codex)

Global rules as other v2 specs (tokens only, no new deps, cacheComponents ON, gate = lint + tsc, no jest.config edits,
no docs edits, no commits, nothing wider than 360 px, contrast ≥ 4.5:1 for text).

## Goal
Sections are separated by **alternating tone** — makrana (light) and obsidian (dark) — instead of hairline borders.
Graphics and the logo are **line-only**, drawn in the opposite tone: makrana lines on obsidian, obsidian lines on
makrana. No filled shapes in the logo or drawings.

## 1. Tone system (globals.css + one helper)
- Utility classes `tone-light` and `tone-dark` that set, for everything inside:
  - light: `background: var(--color-makrana)`, text obsidian, secondary text shadow, accent teak, border
    `obsidian/12`, line-art colour obsidian (drawings use `currentColor`, so set `color` on the drawing wrapper via a
    `--line` custom property: `.tone-light { --line: var(--color-obsidian) } .tone-dark { --line: var(--color-makrana) }`
    and drawings/DimensionLine use `color: var(--line)` instead of a hard-coded `text-teak`).
  - dark: `background: var(--color-obsidian)`, text makrana, secondary text stone, accent teak-light (links, active
    states), border `makrana/15`, focus ring makrana.
  - Both: buttons invert — primary button on dark = makrana bg/obsidian text; on light = obsidian bg/makrana text.
    Implement as `.btn-primary` / `.btn-secondary` component classes that read tone vars, and replace the ad-hoc
    button class strings in sections that change tone (hero, CTA band, enquiry, values, services, process...).
- `Section` wrapper component `src/components/site/section.tsx`: `<Section tone="light|dark" labelledBy=... >` —
  renders `<section class="tone-… py-16 md:py-24">` with the container inside. Use it for home sections and inner page
  sections. Remove `border-t`/`border-b` section separators where tone now separates.
- Drafting grid on dark sections stays at its current opacity; on light sections use `--line` at 5 %.

## 2. Tone order
Header: light. Footer: dark. Adjacent sections must alternate; never two dark in a row.
- **Home:** hero (photo + dark panel, unchanged) → client strip **light** → scroll story **dark** → our work **light**
  (the work-index spec's left column is dark itself; keep the section light) → services **dark** → process **light**
  → values **dark** → testimonials **light** → founder **dark** → enquiry **light** → footer dark.
  (If the CTA band is not on home any more, skip it.)
- **Inner pages:** PageHeader **light** → first content block **light**, then alternate; the CtaBand is always dark and
  must be preceded by a light section and followed by the dark footer → put a light spacer-free section before it, and
  give the footer a 1px `makrana/10` top rule so CTA band and footer read as two blocks.
- Project page: header + project sheet light, gallery dark (photos look better on obsidian), next project light,
  CTA band dark.
- Contact: form section light; contact details column inside it unchanged.
Check each page top-to-bottom in a screenshot list in your report (section → tone).

## 3. Line-only logo
- Header: currently a raster wordmark/mark. Replace the mark with an inline SVG `BrandMark` component
  (`src/components/graphics/brand-mark.tsx`): line-only skyline traced from `public/brand/logo-mark-dark.png`
  (stroke `currentColor`, `fill="none"`, stroke-width 1.5, `vector-effect="non-scaling-stroke"`, viewBox matching the
  PNG's aspect 1016×456 → e.g. `0 0 254 114`), towers + ground line + the window ticks visible in the PNG. Keep the
  wordmark next to it as text-image (raster is fine) but choose `-dark`/`-light` variant by tone: header light →
  dark wordmark; footer dark → light wordmark.
- Footer: replace `logo-full-light.png` with `BrandMark` (makrana lines) + light wordmark + tagline as live text
  ("We design. We build. We deliver.") so it is crisp at any size.
- Splash: if it uses its own SVG skyline, leave it.
- `BrandMark` has `aria-hidden` when next to the wordmark; the home link keeps its accessible name "Braham & Sons —
  home".

## 4. Drawings
All `graphics/illustrations.tsx` + `drafting.tsx` drawings use `var(--line)` (fallback currentColor) and stay line-only.
Remove any `fill` other than `none` (check with a test).

## Tests
- `Section` renders `tone-dark`/`tone-light`.
- Home page section order alternates tones (render home sections in a test or unit-test a `HOME_SECTION_TONES` array
  used by page.tsx — your choice, keep it simple).
- `BrandMark` renders an svg with `fill="none"` and no element with a non-none fill.
- Graphics test: no element inside any illustration has a fill other than none.

Report: files changed, section→tone list per page, tests, lint/tsc, deviations.
