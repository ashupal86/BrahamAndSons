# Build spec v2 — GSAP hero reel + portfolio intake (for Codex)

Global rules as in other v2 specs: tokens only, no new deps (gsap, @gsap/react, sharp are installed), cacheComponents
ON, gate = `npm run lint && npx tsc --noEmit`, don't touch jest.config.ts, don't edit docs/ AGENTS.md DESIGN.md,
don't commit. Nothing wider than 360 px.

## Part A — Hero "project reel" (replaces the single static photo)

Files: `src/components/site/hero.tsx`, new `src/components/site/hero-reel.tsx` (server) +
`src/components/site/hero-reel-motion.tsx` (client), `src/lib/home-content.ts`, CSS in globals.css, tests.

**Content:** `getHomeProjectSections` returns `heroReel`: up to 5 projects with covers, hero project first, then
featured/ordered projects with distinct cover URLs. `Hero` receives `slides: { image: Picture; title: string; slug: string; typology label }[]`.

**Server render (no JS = good page):** all slides stacked absolutely in the existing image area; slide 0 is the
LCP image (`preload`, `fetchPriority="high"`, `sizes="100vw"`), slides 1..n `loading="lazy"` and hidden
(`opacity:0` via `.hero-slide:not(:first-child)`). The obsidian text panel, h1, CTAs stay exactly as now.

**Caption + controls** (bottom-right on md+, under the image on mobile, makrana on obsidian/70):
- Current project title linking to `/work/project/<slug>` + typology label, counter `01 / 05` (tabular).
- One progress segment per slide (2px, teak fill grows over the slide duration — the segment is a `<button>`
  "Show <project title>" that jumps to that slide).
- A pause/play `<button>` (`aria-label` "Pause slideshow"/"Play slideshow", `aria-pressed`) — required by WCAG 2.2.2.
- The caption region is `aria-live="off"`; do not announce every change.

**Motion (client, GSAP dynamically imported after `requestIdleCallback`/load — must not block LCP):**
- Slide duration 6 s. Transition 1.4 s `power3.inOut`: incoming slide revealed by
  `clip-path: inset(0 0 0 100%)` → `inset(0)` (wipe from right, like a drawing being unrolled) while its image scales
  1.15 → 1.0; outgoing slide drifts x -4% and scale 1.0 → 1.05 underneath, then resets hidden.
- Continuous slow Ken Burns on the active image (scale 1 → 1.06 over the slide duration).
- Caption text swaps sequentially (out y:-12/fade, then in y:12/fade), never overlapping.
- Progress segment fill driven by the same timeline (scaleX 0 → 1).
- Desktop (≥1024px) only: ScrollTrigger parallax — image layer moves `yPercent: 12` and the text panel `yPercent: -8`
  as the hero scrolls out (`scrub: true`). Mobile: no ScrollTrigger import.
- Pause when: pause button pressed, pointer hovers the caption/controls, keyboard focus inside the hero,
  `document.hidden`, or the hero is off-screen (IntersectionObserver). Resume on the reverse (not if user paused).
- Prefetch next slide image ~1 s before its transition (set `loading="eager"` on the next `<img>`).
- `prefers-reduced-motion: reduce`: no GSAP import at all; show slide 0; segment buttons still switch slides
  instantly; no autoplay; pause button hidden.
- Cleanup: `gsap.context().revert()` + remove listeners on unmount; generation-guard the dynamic import like
  `scroll-story-motion.tsx`.

**Remove:** the old single `ContentImage` hero wrapper. Keep `ProofStats` untouched.

**Tests:** server render lists all slides with links to their slugs, only slide 0 has `preload`/high priority,
pause button and N segment buttons with accessible names; `home-content` test for `heroReel` (≤5, hero first,
distinct covers).

## Part B — Portfolio intake via JSON (until the client approves Sanity)

The owner will drop new projects in a folder; one command turns them into optimised site content.

**Intake folder (git-ignored):** `brahmansons-website/content-intake/<slug>/` containing raw photos (jpg/png/webp/heic
not required) and `project.json`:
```json
{ "title": "", "typology": "office|home|cafe|...(Typology union)", "city": "", "summary": "",
  "brief": "", "area": "optional e.g. 5,000 sq ft", "year": 2025, "featured": false,
  "cover": "file-name.jpg", "photos": [{ "file": "a.jpg", "alt": "required, describe the space" }] }
```
Add `content-intake/` to `.gitignore` and commit `content-intake/README.md` + `content-intake/_example/project.json`
(README force-added) explaining the format.

**Script** `scripts/import-projects.mjs` (`npm run import:projects`), Node + sharp only:
- For each intake folder (skip `_example`): validate `project.json` (required title, typology in the allowed set,
  summary, cover present among photos, every photo has alt) — print clear errors and skip the folder on failure.
- Convert every photo to WebP: max 2000 px long edge, quality 78, strip metadata, auto-rotate (EXIF); write to
  `public/media/work/<slug>/<kebab-name>.webp`; warn if any output > 500 KB (re-encode at q 70 once).
- Generate `lqip` (20 px wide WebP, base64 data URL) and record `width`/`height`, same shape as existing seed
  entries.
- Upsert into `src/content/seed.json` `projects` by slug (`_id: project-<slug>`), `order` = after the current max
  for new ones, preserve existing order on update. Body = summary paragraph in the same portable-text shape the seed
  already uses. Write JSON with 2-space indent, keep other content untouched.
- `--dry-run` flag prints what would change.
- Idempotent: running twice produces no diff.
- Unit-test the pure parts (validation + seed upsert) in `scripts/import-projects.test.mjs` or a `src/lib` helper
  with a `.test.ts` — whichever the jest config already picks up (check `testMatch`).

**AGENTS.md is mine to update** — don't edit it; I will document the command.

Report: files changed, tests, lint/tsc, deviations.
