### Stitch Screens (Project `17201104712681247834` · Design System `assets/10089411673438836960`)

| Frame | Device | Screen ID | Screenshot Download URL |
|---|---|---|---|
| 1 — Skyline drawing (mid-stroke) | Desktop | `d0ca1bfe875e49509a468f44533bddc6` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/a0df22e6df5f407fb6b9985de6cf263c:download |
| 2 — Skyline complete | Desktop | `8f721a9403de43eca478a92a230e8246` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/8801f6e221c54e07a012d13fd6531faf:download |
| 3 — Skyline + wordmark + tagline | Desktop | `f430b4f0aef949b1af081ef3c2d86944` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/4a5ff618f72e47aba95d1cd3ea5edfde:download |
| 4 — Curtain half lifted over hero | Desktop | `734c4e3abdf846df8df86e3b3b68c693` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/18eb35304a2545ccae60aa4da5b2e708:download |
| 1 — Skyline drawing (mid-stroke) | Mobile | `c7a5960de1c343f8b9e0efd4da83c61d` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/a9c02c56e1c541db9d687482f28aabab:download |
| 2 — Skyline complete | Mobile | `9cdd9bc9cc12484a881beadf1d3a8aa1` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/4b0569fcc88b4c4caaf08a5e5d7d58a6:download |
| 3 — Skyline + wordmark + tagline | Mobile | `1f7a5b0590584f8d8044c77dcb6f79e8` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/3c86ca3fd80e4c8c831cdf4ca7c73385:download |
| 4 — Curtain half lifted over hero | Mobile | `d5e270a2f76c486fb7bed003b37ad8ed` | https://stitch.googleapis.com/v1/projects/17201104712681247834/files/2a7af24e217e41c89fd9e8b4b13ae5db:download |

---

### MOTION SPEC

**Total Duration:** `1550 ms` (`1.55 s`, within the `<= 1.6 s` budget).

#### Per-Step Timings & Easings

| Window | Step | Properties & Values | Easing |
|---|---|---|---|
| `0 ms → 240 ms` (`240 ms`) | Baseline draw | Ground `<line>`: `stroke-dashoffset: 1 → 0` (`pathLength="1"`) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `60 ms → 680 ms` (`360 ms` each, `65 ms` stagger) | 5-building skyline draw | Buildings 1–5 `<path>` elements start at `60`, `125`, `190`, `255`, `320 ms`: `stroke-dashoffset: 1 → 0` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `640 ms → 920 ms` (`280 ms`) | Wordmark fade-in | `BRAHAM&SONS`: `opacity: 0 → 1`, `transform: translate3d(0, 6px, 0) → translate3d(0, 0, 0)` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `720 ms → 1020 ms` (`300 ms`) | Tagline fade-in | `"We design. We build. We deliver."`: `opacity: 0 → 1`, `transform: translate3d(0, 6px, 0) → translate3d(0, 0, 0)` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `1020 ms → 1150 ms` (`130 ms`) | Lockup hold | Complete lockup rests centered on `#18181A` | — |
| `1150 ms → 1550 ms` (`400 ms`) | Curtain exit lift | Splash panel: `transform: translate3d(0, 0, 0) → translate3d(0, -100%, 0)`; `"Skip"` fades `opacity: 1 → 0` over first `120 ms` | `cubic-bezier(0.76, 0, 0.24, 1)` |

#### SVG Skyline `stroke-dashoffset` Approach
- Render the 5-building skyline in `#F5F5F0` at `1.5px` (`fill="none"`, `strokeLinecap="square"`, `strokeLinejoin="miter"`, `vectorEffect="non-scaling-stroke"`) as 1 baseline `<line>` and 5 open `<path>` strokes (`M x,base V top H right V base`).
- Normalize each stroke with `pathLength="1"`, `strokeDasharray="1"`, and initial `strokeDashoffset="1"` (or compute exact pixel lengths via `getTotalLength()` into `--path-len` in `useLayoutEffect`), then animate `stroke-dashoffset` to `0` using pure CSS `@keyframes` so no extra JS animation chunk is required above the fold.

#### Exit Transition
- Animate only GPU-composited `transform: translate3d(0, -100%, 0)` on the fixed `#18181A` container (`0px` radius, flat bottom edge, no shadow, no gradient).
- Set `pointer-events: none` as soon as the exit lift begins (`1150 ms` or immediately on skip) so underlying hero CTAs (`Get a free quote`, `Call +91 89203 72862`) are clickable before the lift finishes.
- Unmount (or set `hidden` / `display: none`) on `transitionend` / at `1550 ms`.

#### Behavioral, Performance & Accessibility Rules
1. **Once per browser session (`sessionStorage`):** Gate display on `sessionStorage.getItem('bs_splash_seen') !== '1'`; write `sessionStorage.setItem('bs_splash_seen', '1')` when the splash starts (or is skipped) so reloads and back/forward visits in the same tab do not replay it.
2. **Never on repeat navigation:** Mount only on initial session entry and never trigger during Next.js client-side route transitions.
3. **Skipped for `prefers-reduced-motion`:** Both a CSS rule (`@media (prefers-reduced-motion: reduce) { .splash-overlay { display: none !important; } }`) and a JS check (`window.matchMedia('(prefers-reduced-motion: reduce)').matches`) skip the splash completely with zero delay.
4. **Non-blocking overlay for LCP:** Render as a `position: fixed; inset: 0; z-index: 60` overlay *above* the server-rendered page. Never hide, delay, or `display: none` the underlying `<main>` or hero `<img>` (`preload`), allowing the browser to fetch and paint the LCP image immediately beneath the curtain.
5. **Instant skip on click/tap or `Escape`:** Clicking/tapping the bottom-right `#A8A49E` `"Skip"` button or anywhere on the `#18181A` panel, or pressing `Escape` (`keydown`), immediately sets `bs_splash_seen = '1'`, sets `pointer-events: none`, and triggers a fast `220 ms` upward exit (`cubic-bezier(0.22, 1, 0.36, 1)`).
6. **`aria-hidden` with reachable page content:** Mark the splash container `aria-hidden="true"` and give the visual `"Skip"` control `tabIndex={-1}` (no focusable descendants inside `aria-hidden`, no focus trap). Screen readers and keyboard Tab order remain on the live server-rendered home page beneath the overlay at all times, while `Escape` still dismisses visually.
