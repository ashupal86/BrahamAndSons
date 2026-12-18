# Build spec v2 — home scroll story, rework (for Codex)

Files: `src/components/site/scroll-story.tsx`, `scroll-story-motion.tsx`, story block in `src/app/globals.css`,
`scroll-story` tests. Same global rules as other v2 specs (tokens only, no new deps, gate = lint + tsc, no jest.config
edits, no commits). GSAP stays dynamically imported and desktop-only (keep the existing generation/revert pattern).

## Problems with the current version (seen in screenshots)
1. Pinned stage is 70vh with a half-width image: large dead area below, feels like a small card, not a story.
2. Text cross-fades simultaneously → outgoing and incoming copy overlap ("Build" ghosting over "Deliver").
3. Images are unlabelled renders; nothing ties a beat to a real project.
4. Mobile is three plain stacked cards with no sense of progression.
5. Progress bars are decorative, not navigable.

## Desktop (≥1024px, motion allowed)
Pinned stage height `calc(100svh - 56px)` (condensed header), pinned at `top 56px`. Grid 5/7:
- **Left column (text, vertically centred):**
  - Step counter `01 / 03` in `tabular text-sm text-shadow` (a real sequence, so numbering is justified).
  - Beat title `text-6xl font-display` ("Design." / "Build." / "Deliver.").
  - Body copy max-w-md.
  - Below: a vertical step list (all 3 beat names) — the active one obsidian, others stone, each a `<button>` that
    scrolls to that beat's position in the ScrollTrigger (`st.start + (st.end - st.start) * i/(count-1)`), smooth.
  - A 2px teak line to the left of the list that grows with scroll progress (scaleY, scrubbed).
  - Text change is **sequential**: outgoing title/body move y:-24 + fade out in the first half of the transition,
    incoming move from y:24 + fade in during the second half. Never both visible.
- **Right column (image, full stage height):** all three images stacked absolutely. Incoming image reveals with
  `clip-path: inset(100% 0 0 0)` → `inset(0)` (a wipe up), while its inner image scales 1.12 → 1. The outgoing image
  stays underneath (no fade) and drifts scale 1 → 1.05. Scrub 0.6.
  - Caption bar at bottom-left of each image: project title + typology/location as a link to `/work/project/<slug>`
    (makrana text on an obsidian/70 strip, `text-sm`). Clickable only for the active frame (`pointer-events`).
- Scroll length: `+=${count * 90}%` (≈ 0.9 viewport per beat, last beat holds before unpin).
- Remove the horizontal `story-progress` bars (replaced by the step list).

## Mobile / tablet (<1024px) and reduced motion
No JS animation. CSS-only stacked sticky cards:
- Each `story-frame` is `position: sticky; top: calc(64px + i*12px)` with obsidian-free makrana background and a
  top border, so each card slides up over the previous and the previous card's edge stays visible (a stack).
- Card content: image (aspect 4/3) with the same caption link, then counter `0i / 03`, title `text-3xl`, body.
- Reduced motion: same layout but `position: static` (plain list). No clip-path, no scale.

## Markup / a11y
- Server component renders all content (SEO, no-JS works = mobile layout). Client wrapper only adds motion.
- Step buttons: `aria-current="step"` on the active one; `aria-label="Go to <beat>"`. Hidden text frames get
  `aria-hidden` while inactive in pinned mode only.
- h2 "We design. We build. We deliver." stays; beat titles h3.
- Nothing wider than 360px; no CLS on unpin (pin-spacing on).

## Tests
- Server render: 3 frames, each with counter text `0n / 03`, h3, and a caption link to the project slug.
- Step list renders 3 buttons with accessible names.

Report files changed and lint/tsc results.
