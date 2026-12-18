# Build spec v2 — Work, Project, Services, Contact (for Codex)

Follows `build-spec-v2-home.md` (same global rules: tokens, server-first, CTA labels, reduced motion, accessibility,
tests, gate, no commit). Reuse the components built for the home page: `CtaBand`, `ProjectCard`, `TitleBlock`,
`ProcessSteps`, `EnquiryForm`. Previews: `docs/design/prototype/v2/{work,project,services,contact}-{desktop,mobile}.webp`.
Where spec and preview disagree, the spec wins. Paths are inside `brahmansons-website/`.

## 1. Work index — `src/app/(site)/work/page.tsx` and `work/[typology]/page.tsx`
- Header: `h1` "Selected work across Delhi NCR" (display), one-line intro (shadow, ≤ 68ch).
- Typology filter as **links** (not client state): All, Offices, Homes, Cafés & restaurants, Commercial — each its own
  crawlable route (`/work`, `/work/office`, …, use existing typology keys/labels). Active link: teak 2 px underline +
  `aria-current="page"`. Horizontal scroll on mobile, no wrapping.
- Grid: 3 columns desktop, 2 tablet, 1 mobile; every card image the same 4:3 ratio (`ProjectCard` with `TitleBlock`
  Location + Type/Scale). No "Project 01" labels.
- Empty typology: "No projects in this category yet." + link "See all projects".
- End with `CtaBand` title "Planning a commercial or residential space?".
- *Test:* filter links render with the correct hrefs and `aria-current` on the active one.

## 2. Project page — `src/app/(site)/work/project/[slug]/page.tsx`
Order: breadcrumb → title → summary → cover → project sheet + approach → gallery → brochure → CTA → next project.
- Title area first, on makrana (breadcrumb "Work / {typology}", `h1` display 44→72 px, summary). Then the cover photo
  full-bleed, 16:9 desktop / 4:3 mobile, `preload`.
- Two columns: left `TitleBlock` full ("Project sheet": Location, Typology, Scope/area, year if present); right `h2`
  "Design approach" + `PortableContent` body.
- Gallery: existing `ProjectGallery` (lightbox) with editorial layout: first image full width, then pairs. Captions under
  images when present (15 px shadow).
- **Brochure:** add an optional `brochure` file field to the Sanity `project` schema (`type: "file"`,
  `options.accept: "application/pdf"`, title "Brochure (PDF)") + `brochure?: { url: string; size?: number }` in types +
  GROQ projection `"brochure": brochure.asset->{url, size}`. Render a bordered row "Download the project brochure (PDF)"
  with a file icon and size, `download` attribute, only when present. Seed projects have none — do not commit the PDF.
- `CtaBand` title "Planning a space like this?", secondary actions "Book a site visit" and Call; primary label
  "Request a quote for a similar space" linking to `/contact?type={typology}#enquiry`.
- Next project: one wide card (image left, title + typology right) linking to the next project in order (wrap around).
- *Test:* brochure row renders only with a brochure; next-project wraps from last to first.

## 3. Services — `src/app/(site)/services/page.tsx`
- `h1` "Services", intro line. For each service (from `getServices()`): a section with `h2` name, description, a
  "What's included" list if the service has items (else skip), and two actions: "Get a free quote" + "Book a site visit".
- `ProcessSteps` once on the page, then 3 related projects (`ProjectCard`), then `CtaBand` "Ready to walk your site?"
  with secondary "Book a site visit".
- Do not create per-service routes in this task.

## 4. Contact — `src/app/(site)/contact/page.tsx`
- `h1` "Tell us about your space", line "Share your site details or book a consultation across Delhi NCR. We call back
  within one working day."
- Left (7 cols): `EnquiryForm` inside `section id="enquiry"` (keep server action, validation, honeypot, `?type=` preselect).
  Inline field errors under the field in `text-error` with the field's `aria-describedby`; success panel
  "Enquiry sent. We'll call you within one working day."
- Right (4 cols): "Direct contact" bordered list — Phone (tel:), WhatsApp (wa.me), Email (mailto:), Location
  ("Greater Noida, India"). No embedded map iframe (performance); a text link "Open in Google Maps" instead.
- *Test:* `?type=site-visit` preselects "Site visit"; contact links have correct protocols.

## 5. Cross-page checks
- Every page: one `h1`, `generateMetadata`/`routeMetadata` unchanged or improved, JSON-LD still emitted.
- Old v1 classes/tokens (`charcoal`, `oak`, old `teak` #C07A52) must not remain anywhere in `src/`.
- Journal, studio-profile, privacy, newsletter pages must still render with v2 tokens (no layout work beyond that).

## Gate
`npm run lint && npm test && npm run build` pass. Do not commit. Report files changed per section and gate results.
