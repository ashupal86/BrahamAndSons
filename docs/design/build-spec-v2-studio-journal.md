# Build spec v2 — Studio and Journal (for Codex)

Same global rules as the other v2 specs (tokens, server-first, no new deps, cacheComponents: no top-level runtime data
outside Suspense, don't touch jest.config.ts, your gate is `npm run lint && npx tsc --noEmit`, don't commit).
Reuse: `ProofStats` (hero.tsx), `ClientMarquee`, `ProcessSteps`, `CtaBand`, `ProjectCard`, testimonials markup from
the home page (extract it to `src/components/site/testimonials.tsx` and use it on both pages — no copy-paste).

## Studio — `src/app/(site)/studio-profile/page.tsx`
Order: header → founder → stats → clients → how we work → testimonials → where we work → CTA.
- Keep header and founder block. Founder photo max 5 of 12 columns; text column vertically centred.
- Replace the custom stats markup with `ProofStats` (one stats component sitewide; fixes the "+" / "sq ft" spacing).
- `ClientMarquee` with the settings clients.
- `ProcessSteps` titled "How we work".
- Testimonials (shared component).
- "Where we work": keep the area list, add a single line under it: "Based in Greater Noida; site visits across
  Delhi NCR." (from settings address, not hard-coded city if settings has it).
- `CtaBand` "Ready to walk your site?" with secondary "Book a site visit".
- JSON-LD: keep existing; if the page has none, add the sitewide business JSON-LD is already in the shell — do nothing.

## Journal — `src/app/(site)/journal/page.tsx`
- With posts: unchanged list behaviour, but cards use v2 tokens and the title-block style (date, reading time if
  present) — no layout redesign beyond that.
- With **no** posts (current seed): remove the inline newsletter form (the footer already has one). Show:
  `h2` "Stories are on the way", one line "Meanwhile, see how our projects came together.", then 3 `ProjectCard`s
  (featured order) and a link "See all projects" → `/work`. Then `CtaBand` "Have a site and a deadline?".
- `robots`: when there are no posts, set `robots: { index: false, follow: true }` in the journal metadata so an empty
  page is not indexed; index normally once posts exist. Add a unit test for the metadata helper/condition.

## Tests
- `testimonials.test.tsx`: renders each quote with its attribution.
- Journal empty state: renders "Stories are on the way" and 3 project links, and no newsletter form inside `<main>`.

Report files changed, tests added, lint/tsc result.
