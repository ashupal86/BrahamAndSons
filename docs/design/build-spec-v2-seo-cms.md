# Build spec v2 — all SEO editable in the CMS (for Codex)

Global rules as other v2 specs (tokens only, no new deps, cacheComponents ON, gate = lint + tsc, no jest.config
edits, no docs edits, no commits). The site must keep working with no Sanity env vars (seed.json fallback).

## Today
- `project` and `post` have an optional `seo { title, description }`; `siteSettings.defaultSeo` has title,
  description, ogImage. Fixed routes hard-code metadata and page headings in each `generateMetadata`.
- `src/lib/seo/metadata.ts#routeMetadata` builds Metadata; sitemap + JSON-LD are already content-driven.

## 1. Shared `seo` object type — `src/sanity/schemaTypes/seo.ts`
Fields (all optional; title shown in Studio as "Search appearance"):
- `title` string — `r.max(60).warning("Google shows about 60 characters")`
- `description` text (rows 3) — `r.min(70).max(160).warning("Aim for 70–160 characters")`
- `ogImage` image (hotspot) with required `alt` — "Image shown when the page is shared"
- `noIndex` boolean — "Hide this page from Google" (default false)
- `focusKeyword` string — "Main search phrase (for the team; not shown on the site)"
Register it, and replace the inline `seo` objects in `project` and `post` with `type: "seo"` (same field names, so
existing data stays valid). Add `seo` to `service` too. Put `seo` fields in a Studio field group "SEO" on each type.

## 2. New document type `pageSettings` — one document per fixed route
Fields: `route` (string, required, **list** options: home, work, services, studio-profile, journal, contact, privacy,
work-<each Typology value>; unique — validate with a custom rule querying other docs), `heading` (string, optional —
overrides the page H1), `intro` (text, optional — overrides the page intro paragraph), `seo` (type seo).
Studio: list them under a "Pages" item in the desk structure (`src/sanity/structure.ts` or wherever the desk is
defined), titled by route label ("Home page", "Work — Offices", …). Preview shows route label + seo title.

## 3. Site-wide settings additions (`siteSettings`)
- `titleTemplate` string, default "%s | Braham & Sons" (used by layout `title.template`).
- `googleSiteVerification` string — "Google Search Console HTML-tag code (only the content value)". Layout
  metadata: `verification: { google: settings.googleSiteVerification ?? process.env.GOOGLE_SITE_VERIFICATION }`.
  Add `GOOGLE_SITE_VERIFICATION=` to `.env.example`.
- `defaultSeo` becomes `type: "seo"` too (keep `title`, `description`, `ogImage` names).

## 4. Data layer
- Types: `Seo` type in `src/lib/sanity/types.ts`; `PageSettings` type; extend `SiteSettings`, `Service`.
- GROQ queries fetch the new fields (`seo{..., ogImage{...image projection used elsewhere}}`).
- `getPageSettings(route)` in `src/lib/sanity/fetch.ts`: Sanity when configured, else seed.json `pages` array.
- seed.json: add a `pages` array with one entry per route. Copy titles/descriptions/headings from
  `docs/seo/seo-plan.md` section 2 (if that file exists when you start; otherwise use the current hard-coded values
  so nothing changes). Typology pages too.
- `scripts/seed-sanity.mjs` imports `pages` as `pageSettings` docs (`_id: page-<route>`), and the new settings fields.

## 5. Metadata resolution — one helper, used everywhere
Rewrite `routeMetadata` (or add `resolveMetadata`) so each route passes `{ path, fallback: {title, description},
seo?: item seo, page?: pageSettings }`. Precedence for every field: item `seo` → `pageSettings.seo` → item-derived
fallback (e.g. project title + summary) → code fallback → `siteSettings.defaultSeo`. OG image: seo.ogImage → item
cover → default ogImage. `noIndex` → `robots: { index: false, follow: true }` (journal's existing "noindex when
empty" rule stays and ORs with it). Canonical unchanged.
- Every `generateMetadata` in `src/app/(site)/**` uses it. No route keeps hard-coded SEO strings except as fallback.
- Page headers (`PageHeader` title/intro, home h1 stays design-owned — only `heading`/`intro` for inner pages) read
  `pageSettings.heading`/`intro` with current text as fallback.
- `sitemap.ts` excludes `noIndex` items/pages.

## 6. Tests
- Resolver precedence (item > page > fallback > default), OG image fallback chain, noIndex → robots.
- seed.json has a `pages` entry for every route in the route list.
- Sitemap omits a noIndex project.

Report: files changed, tests, lint/tsc, deviations.
