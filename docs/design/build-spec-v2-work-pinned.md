# Build spec v2 — "Our work" scroll carousel + Design/Build/Deliver timeline (for Codex)

Global rules: AGENTS.md. Server components by default; GSAP + ScrollTrigger only via dynamic import, desktop
(>=1024px) only, after load; no GSAP on phones or with prefers-reduced-motion. Keep tests co-located and green.
Do not edit jest.config.ts. Do not touch seed.json content.

## 1. "Our work" becomes a horizontal scroll carousel (replaces the split-screen list)

Files: `src/components/site/work-index.tsx`, `work-index-motion.tsx`, `work-index.test.tsx`, globals.css
`.work-index-*` rules (replace them). Home page usage unchanged (`<WorkIndex projects={work} />`).

Desktop (>=1024px):
- The containing section content pins below the 56px header, with its heading and "See all work" link kept visible and a
  top margin of about 2rem; a row of project cards (cover photo,
  ~60vh tall, ~40vw wide, gap 1.5rem) moves right-to-left as the visitor scrolls down (GSAP ScrollTrigger
  scrub, `x` of the track from 0 to -(trackWidth - viewportWidth)). Section heading + "See all work" link above
  the track. Thin teak progress bar under the track.
- Cards at rest: photo only (no text).
- The card fully in view and closest to the horizontal centre automatically expands: desktop derives the active card
  from the pinned ScrollTrigger/card geometry; phones and reduced motion use an IntersectionObserver rooted at the
  horizontal track with a threshold of about 0.9. As the next card reaches the centre, the previous collapses. Click
  (or Enter/Space) on a card still expands it and centres it when appropriate. The card widens (~40vw -> ~65vw, GSAP or CSS transition on
  width/flex-basis) and a details panel slides in over the bottom of the photo: title, type (typologyLabels),
  location, scope if present, "N photos", and a "View project" link. Only one card expanded at a time; clicking
  another collapses the first. Clicking the expanded card's photo, or the link, opens `/work/project/<slug>`.
  Escape collapses. ScrollTrigger must be refreshed after an expand/collapse changes track width.
- Card element: a `<button aria-expanded>` wrapping the image when collapsed; when expanded, the panel contains
  a real `<Link>`. Visible focus ring.
Phones / tablets (<1024px): no pinning, no GSAP. Native horizontal scroll (`overflow-x: auto`,
`scroll-snap-type: x mandatory`), cards ~80vw. Tap expands the same details panel (height/overlay, not width);
tap the link to open the project.
Reduced motion: no scrub, no width animation; layout as phones (native horizontal scroll), expand is instant.
No JS: native horizontal scroll of cards, each card a plain link to its project with title visible.
Only the first 2 covers eager; others lazy with `sizes="(min-width:1024px) 65vw, 80vw"`.
Tests: every project renders a card with its cover alt; active-card changes from mocked scroll/observer position set
aria-expanded and show title, type, location and a link to `/work/project/<slug>`; only one expanded at a time;
Escape collapses.

## 2. Design / Build / Deliver becomes a big numbered timeline

Files: `scroll-story.tsx`, `scroll-story-motion.tsx`, their CSS, tests. Same props (`heading`, `beats`, `projects`).
- No pinning. A vertical teak line runs down the section (left edge on phones, centre on desktop) and fills from top
  as the visitor scrolls (CSS `animation-timeline: view()` where supported, else a small IntersectionObserver/
  scroll handler; GSAP optional on desktop only). Unfilled part: stone at low opacity.
- Three steps along the line, each with a large step number ("01", "02", "03" — this IS a sequence) on the line,
  the beat title (Design. / Build. / Deliver.) and its sentence, and one photo from `projects` (landscape, ~3:2).
- Desktop: alternate sides (text left/photo right, then swapped). Phones: line on the left, text then photo.
- Each step reveals once as it enters (number scales from the line, photo fades/slides 24px). One reveal only,
  nothing on reduced motion.
- Tone stays as passed (`tone` prop).
Tests: three steps render with numbers, titles, sentences, images; heading present.

Done = lint, tsc, jest, build pass. Report what changed and anything not done.
