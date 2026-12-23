# Build spec v2 — pinned "Our work" + Design/Build/Deliver timeline (for Codex)

Global rules: AGENTS.md. Server components by default; GSAP + ScrollTrigger only via dynamic import, desktop
(>=1024px) only, after load; no GSAP on phones or with prefers-reduced-motion. Keep tests co-located and green.
Do not edit jest.config.ts. Do not touch seed.json content.

## 1. "Our work" becomes a pinned story (replaces the split-screen list)

Files: `src/components/site/work-index.tsx`, `work-index-motion.tsx`, `work-index.test.tsx`, globals.css
`.work-index-*` rules (replace them), home page usage unchanged (`<WorkIndex projects={work} />`).

Behave like the current Design/Build/Deliver scroll story (`scroll-story.tsx` / `scroll-story-motion.tsx`) — reuse
its pattern and CSS approach (pinned grid `grid-template-rows: minmax(0,1fr); align-items: stretch`, wipe-up photo
swap with slight zoom, outgoing text slides out before incoming slides in). Extract a shared helper only if it removes
real duplication; do not contort the story code.

Desktop (>=1024px):
- Section pins below the 56px header, full remaining viewport height, width split exactly 50/50, edge to edge.
- One step per project (cover photo). Scroll distance ~70vh per step.
- Left (obsidian): counter "03 / 13", project title (display font, large), "Offices / Noida" meta line, one-line
  summary, and a text link "View project" to `/work/project/<slug>`. Text swaps per step (out, then in).
- Below the text: a compact vertical list of ALL project names (small, dim), current one in makrana with a teak rule;
  each name is a button that scrolls to that step. If the list is taller than the space, it scrolls so the active
  name stays visible.
- Right: the cover photo fills the half; next project's cover wipes up over it (clip-path) with slight zoom-out.
  Caption bottom-left: "+N photos" when the project has a gallery, linking to the project page.
- A "See all work" link to `/work` at the end of the left column.
Phones / no JS / reduced motion: no pinning. One card per project, stacked: cover photo (4:5), title, meta, link.
Use CSS sticky stacking like the story's phone version if it is cheap; otherwise a plain list.
Only the first cover is eager; others lazy with explicit `sizes` (`(min-width:1024px) 50vw, 100vw`).
Tests: renders every project title + link to its page; phone fallback markup present; active-step logic if extracted.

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
