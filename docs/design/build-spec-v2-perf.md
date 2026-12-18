# Build spec v2 — Performance pass (for Codex)

Baseline (Lighthouse mobile, production build, 2026-12-18): home **90** perf, LCP 2.8 s, TBT 290 ms, 637 KB;
project page 99, LCP 1.7 s. Old PHP site: 66, LCP 14.7 s, 10.6 MB. Target: home ≥ 95, LCP < 2.5 s, TBT < 150 ms.
Paths are inside `brahmansons-website/`. Same rules as earlier specs (tokens, no new deps, no commit,
cacheComponents: no top-level runtime data outside Suspense, don't touch jest.config.ts, don't run `npm test` /
`next build` in your sandbox — your gate is `npm run lint && npx tsc --noEmit`).

## 1. MUI only where it is used (AGENTS.md rule: "MUI only for the project gallery, never on the home page")
- `src/app/(site)/layout.tsx` wraps every page in `AppRouterCacheProvider` (Emotion) — that ships MUI/Emotion runtime
  on the home page. Remove it from the root layout. Wrap only the gallery: render the provider inside
  `src/components/site/project-gallery.tsx`'s parent on the project route (or inside a small client wrapper used only
  there). The project page must still render the masonry gallery with no hydration warnings.

## 2. Hero intro without GSAP
- `src/components/site/hero-intro.tsx` imports GSAP into the home page's first-load JS just to fade three lines in.
  Replace with a CSS-only entrance: `[data-hero-line]` gets `@keyframes hero-line-in` (translateY 16px→0, opacity 0→1,
  600 ms, `cubic-bezier(.16,1,.3,1)`, 80 ms stagger via `:nth-child`) in `globals.css`, disabled under
  `prefers-reduced-motion`. Delete `hero-intro.tsx` (make `Hero` a pure server component). The `h1` must be visible to
  crawlers and in the first paint (animate only transform/opacity, start `opacity:0` only inside the keyframe with
  `animation-fill-mode: both`).

## 3. ScrollTrigger only on desktop, loaded after paint
- `scroll-story-motion.tsx` pulls GSAP + ScrollTrigger (≈113 KB) into the home bundle for all devices, but pinning is
  desktop-only (mobile = stacked cards). Load GSAP/ScrollTrigger with dynamic `import()` inside the effect, only when
  `matchMedia('(min-width: 1024px)').matches && !reducedMotion`. Remove the static imports and `useGSAP` if no longer
  needed (use `useEffect` + `gsap.context()` cleanup). Mobile must download zero GSAP bytes.

## 4. Images
- Splash wordmark: generate `public/brand/logo-wordmark-light.webp` at 400 px wide (2× of 200 px) from the PNG, and
  use it in `splash.tsx` with the correct intrinsic `width`/`height` matching its real ratio (1444×168 → 8.6:1, so
  200×23 displayed). Fixes "incorrect aspect ratio" and saves ~35 KB.
- Header wordmark via `next/image` is requested at `w=640` for a 20–28 px tall logo: give it accurate `width`/`height`
  props and `sizes="160px"` so a small variant is chosen. Same for the mark.

## 5. Remove dead code
- `src/components/site/hero-line.tsx` and `src/components/ui/background-beams.tsx` are imported nowhere — delete them.
  Verify with a repo-wide search first; if anything imports them, keep and report.

## 6. LCP image
- Confirm the hero `ContentImage` has `preload`, `fetchPriority="high"` and `sizes` matching the layout
  (`(max-width: 767px) 100vw, 100vw` is fine) and that nothing above it (header logo) uses `preload`.

## Report
Files changed per section, lint/tsc results, anything skipped and why. I will run tests, build and Lighthouse.
