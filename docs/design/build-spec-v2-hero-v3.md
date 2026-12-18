# Build spec v2 — hero redesign (logo skyline + slide-in names) (for Codex)

Supersedes the controls/caption parts of build-spec-v2-hero-portfolio.md Part A. Global rules as other v2 specs
(tokens only, no new deps, cacheComponents ON, gate = lint + tsc, no jest.config edits, no docs edits, no commits,
nothing wider than 360 px). The current uncommitted hero-reel work in the tree is your starting point — keep what
fits, delete what this spec removes.

## Remove
- Pause/play button, progress segments, counter, caption bar, project-title overlay. The reel has **no controls**.
- Hero paragraph ("Design, civil work…") and the "We call back within one working day" line.

## Layout
Full-bleed photo reel filling `calc(100svh - 64px)` (min 560px) on md+; obsidian scrim on the left
(`linear-gradient(90deg, obsidian/90 0%, obsidian/70 35%, transparent 65%)`). Content block left-aligned inside
`container-page`, vertically centred, max-width ~34rem. Mobile (<768px): photo reel `55svh` on top, content block below
on solid obsidian (no scrim), same order.

Content, top to bottom (makrana on obsidian — dual-tone):
1. **The client's exact logo skyline** — inline the paths of `public/brand/logo-mark.svg` (traced from the original
   logo; do not alter the geometry) in a `LogoSkyline` server component (`src/components/graphics/logo-skyline.tsx`),
   `stroke="currentColor"`, `fill="none"`, width 180px md / 132px mobile, `aria-hidden`. It is the signature moment:
   GSAP draws it on once after load (each path `pathLength="1"`, dashoffset 1 → 0, stagger 0.06 s, total ≈ 1.6 s,
   `power2.inOut`). Without JS / reduced motion it is simply drawn.
2. **h1** "We design. We build. We deliver." — the logo's own tagline. `clamp(2.5rem, 5vw, 4.25rem)`, leading .95, one
   phrase per line on md+. Keep the existing CSS line-stagger entrance.
3. **Slide-in names line** — `<p>`: "Interiors for " + a rotating word, in teak-light. Words come from the typology
   labels that have projects (content-driven, `typologyLabels` in plural lowercase: "offices", "cafés & restaurants",
   "homes", …) plus "coworking spaces" if a coworking project exists. One line tall, the word box clips
   (`overflow: hidden; height: 1lh; display: inline-grid`): GSAP slides the current word up and out
   (`yPercent: -100`, fade) while the next slides up in from below (`yPercent: 100 → 0`), 0.6 s `power3.out`, hold
   2.2 s, loop. The word box width eases to the incoming word's width (measure, tween `width`) so there's no gap or
   jump. Accessibility: a `sr-only` span with the full list ("Interiors for offices, coworking spaces, cafés &
   restaurants and homes.") and the animated part `aria-hidden`. No JS / reduced motion: show the first word, static.
4. **Actions:** primary button "Get a free quote" → `/contact#enquiry` (makrana bg, obsidian text, 52px) and a text link
   "or call +91 …" (`tel:`), on one row (wrap on mobile).

## Reel behaviour (behind the scrim)
- Up to 5 slides (`heroReel` from home-content — keep). Slide 0 is the only `preload`/`fetchPriority="high"` image;
  others lazy, next one set eager ~1 s before its turn.
- 6 s per slide; transition = 1.2 s crossfade with the incoming image scaling 1.08 → 1.0 (calm behind text — no wipes).
  Continuous slow Ken Burns on the active image.
- Pauses automatically when the hero is off-screen (IntersectionObserver) or the tab is hidden; resumes after.
  Also pauses while the pointer is over the content block or keyboard focus is inside the hero.
- Reduced motion: no GSAP import, slide 0 only, no rotation of names, skyline drawn statically.
- Desktop-only (≥1024px) ScrollTrigger parallax: reel `yPercent: 10`, content `yPercent: -6` while scrolling out.
- GSAP is dynamically imported after `load` (requestIdleCallback fallback setTimeout 1 s); generation-guard + revert
  on unmount, as in scroll-story-motion.
- Guard `window.matchMedia` (jsdom lacks it): `window.matchMedia?.(...)?.matches ?? false`.

## Keep
`ProofStats` below the hero unchanged. LCP must remain the slide-0 image.

## Tests
- Hero renders: h1 text, sr-only names sentence listing every rotating word, primary link `/contact#enquiry`, `tel:`
  link, `LogoSkyline` svg with `fill="none"` paths, exactly one image with high fetch priority, **no** button elements
  in the hero.
- home-content `heroReel` test (≤5, hero first, distinct covers).
- Rotating-words helper `getHeroNames(projects)` unit test (content-driven, de-duplicated, coworking rule).

Report: files changed, tests, lint/tsc, deviations.
