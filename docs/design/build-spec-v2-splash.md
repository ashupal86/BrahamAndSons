# Build spec v2 — Splash screen (for Codex)

Design: Stitch frames listed in `docs/design/splash-v2-agy.md` (skyline draws itself → wordmark + tagline → obsidian panel
lifts away). Timings in that file are the source of truth for motion. This spec overrides it where they differ.
Read `AGENTS.md` first. Paths are inside `brahmansons-website/`.

## Behaviour (non-negotiable)
1. **Decided before first paint.** A tiny inline script in `<head>` (in `src/app/(site)/layout.tsx`, via
   `<script dangerouslySetInnerHTML>`; no `next/script`, no external file) runs:
   ```js
   try{if(!sessionStorage.getItem('bs_splash_seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.splash='on';sessionStorage.setItem('bs_splash_seen','1')}}catch(e){}
   ```
   (agy's version checked storage after hydration — that would flash the page, then cover it. Not allowed.)
2. The overlay markup is **server-rendered on every page but hidden by default**; CSS shows it only under
   `html[data-splash="on"]`. No JS → no splash. Reduced motion → no splash. Second page in the session → no splash.
3. **Never delays LCP.** The overlay is `position:fixed; inset:0; z-index:60` above the page; the page, header and hero
   image render and load normally underneath. Do not hide `<main>`, do not add `preload` changes.
4. **Pure CSS animation** for the draw-in and fades (`@keyframes` in `globals.css`, `stroke-dashoffset` with
   `pathLength="1"`). No GSAP, no motion library in this component.
5. **Client component `splash-dismiss.tsx`** (the only JS): on mount, if `html[data-splash="on"]`, listen for
   `animationend` of the exit keyframe → remove `data-splash` (overlay goes `display:none`). Click/tap anywhere on the
   overlay, the Skip button, or `Escape` → add `data-splash="skip"` which runs a 220 ms exit
   (`cubic-bezier(0.22,1,0.36,1)`), then remove the attribute. Clean up listeners.
6. **Accessibility:** overlay `aria-hidden="true"`; Skip is a `<button tabIndex={-1}>` (visual only); no focus trap; the
   page beneath stays in the tab order and accessibility tree. `pointer-events:none` once the exit starts.
7. Total ≤ 1.55 s (timings from `splash-v2-agy.md`): baseline 0–240 ms, buildings staggered from 60 ms (360 ms each,
   65 ms stagger), wordmark 640–920 ms, tagline 720–1020 ms, hold to 1150 ms, lift 1150–1550 ms
   (`translate3d(0,-100%,0)`, `cubic-bezier(0.76,0,0.24,1)`).

## Visuals
- Panel `bg-obsidian`, everything centred. Skyline: inline SVG, `stroke` makrana, 1.5 px, `fill="none"`,
  `vector-effect: non-scaling-stroke`, 160 px wide desktop / 120 px mobile. Draw it as 1 baseline `<line>` + 5 building
  `<path>`s whose proportions match `public/brand/logo-mark-light.png` (open the PNG and measure: five blocks of different
  heights on one baseline; inner window lines optional — skip them if they cost more than 6 extra paths).
- Wordmark: `<img src="/brand/logo-wordmark-light.png">` 200 px wide desktop / 160 px mobile (never re-typeset).
- Tagline "We design. We build. We deliver." display face, 20 px, makrana.
- Skip: bottom-right, 24 px inset, 15 px, `text-stone`.
- No progress bar, counter, spinner or "loading" text.

## Files
- `src/components/site/splash.tsx` (server): overlay markup + SVG.
- `src/components/site/splash-dismiss.tsx` (client): item 5.
- `src/app/(site)/layout.tsx`: inline head script + render `<Splash/>` once, before `SiteShell` content.
- `src/app/globals.css`: `[data-splash]` rules + keyframes + `@media (prefers-reduced-motion: reduce){.splash{display:none!important}}`.

## Tests
- `splash.test.tsx`: overlay has `aria-hidden="true"`, contains the tagline, Skip has `tabIndex=-1`.
- `splash-dismiss.test.tsx`: with `data-splash="on"` on `<html>`, pressing Escape sets `data-splash="skip"`; firing
  `animationend` removes the attribute.

## Gate
`npm run lint && npm test && npm run build` pass. Do not commit. Report files changed and gate results.
