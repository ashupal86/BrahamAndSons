# Build spec v2 — "Our work" split-screen scroll index (for Codex)

Replaces the home "Our work" reveal-card grid. Global rules as other v2 specs (tokens only, no new deps, server-first,
cacheComponents ON, gate = lint + tsc, no jest.config edits, no docs edits, no commits, nothing wider than 360 px).

Files: new `src/components/site/work-index.tsx` (server) + `work-index-motion.tsx` (client), home `page.tsx`,
`globals.css`, tests. If `ProjectCard`'s `reveal` variant and its CSS become unused, delete them (and their tests).

## Content
All projects with a cover, in the home order. Per project the image list is `[cover, ...gallery]` de-duplicated by URL.
New projects from `seed.json` / the import script appear automatically.

## Desktop (≥1024 px) — the layout works with CSS alone; GSAP only adds polish
Section h2 "Our work" + DimensionLine stays above. Then a two-column grid, each column exactly 50vw (bleed to the
viewport edges, no container padding between them):
- **Left (text), `position: sticky; top: 56px; height: calc(100svh - 56px)`**, obsidian background, makrana text,
  content vertically centred, padding 4–6 vw:
  - Ordered list of every project: title in display font `clamp(1.75rem, 2.6vw, 2.75rem)`, each a link to
    `/work/project/<slug>`. Inactive titles `text-stone/60`; active title makrana with a 2 px teak rule extending
    from the left and its meta (typology label · city · image counter `03 / 07`) revealed under it.
  - If the list is taller than the column (many projects), the list translates so the active item stays centred
    (GSAP `y` tween on the list; without JS it simply overflows hidden with the first items visible).
  - Bottom: "See all work" link to `/work`.
- **Right (images), normal flow:** for each project a group `<div data-work-group>` containing its images; each image
  frame is `height: calc(100svh - 56px)`, 50vw wide, `ContentImage fill`, `object-cover`, lazy, `sizes="50vw"`.
  A small caption chip bottom-left on each frame: image alt shortened? No — show project title only (aria-hidden,
  the left list is the accessible navigation).
- **Active state:** IntersectionObserver (rootMargin `-50% 0px -50% 0px`) on image frames sets the active project and
  image index — this drives the left list. No ScrollTrigger needed for that.
- **GSAP (dynamic import, desktop + no reduced motion only):** each frame's image scales 1.12 → 1 and `yPercent`
  -6 → 6 scrubbed across its passage (subtle parallax); the first frame of each project group reveals with
  `clip-path: inset(100% 0 0 0)` → `inset(0)` scrubbed over the first 40 % of its entry. Active-title change animates
  the teak rule width (0 → 3rem) and meta (y 8 → 0, fade).
- Clicking a title in the left list navigates to the project page (it is a link). Additionally, a small
  "Jump to photos" isn't needed — keep it simple.

## Mobile / tablet (<1024 px)
No split. For each project: a sticky header bar (`top: 64px`, makrana background, border-b) with title link +
typology · city, then its images stacked full-width at `aspect-[4/5]`, lazy, `sizes="100vw"`. No GSAP. The next
project's header pushes the previous one up (natural sticky behaviour).

## Reduced motion
Same layouts, no GSAP, active-state colour changes only (no transitions).

## Performance
Only the first image of the first project may be `loading="eager"`; everything else lazy. No image `preload` here
(the hero owns the LCP image).

## Tests
- Server render: one link per project to `/work/project/<slug>` in the list; the number of image frames equals the
  sum of de-duplicated images; every image has alt text.
- Pure helper `getWorkIndexImages(project)` (dedupe cover + gallery) with a unit test.

Report: files changed, tests, lint/tsc, deviations.
