# Build spec v2 — Home page (for Codex)

Branch `v2`. Source of truth: `DESIGN.md` (v2 "Makrana & obsidian") and the Stitch screens listed at the bottom.
Read `AGENTS.md` first. All paths below are inside `brahmansons-website/`.

## Global rules (apply to every component)
- **Server Components by default.** `"use client"` only where marked below.
- **Tokens, not hex.** Add v2 tokens once in `src/app/globals.css` `@theme`: `--color-obsidian #18181A`, `--color-makrana #F5F5F0`,
  `--color-limewash #E9E7E1`, `--color-shadow #5A5753`, `--color-teak #8A4F2E`, `--color-teak-light #D4956E`,
  `--color-stone #A8A49E`, `--color-error #A3322A`. Replace old `charcoal`/`oak`/old `teak` usages with the v2 ones; delete
  the old tokens once nothing references them. Components use Tailwind classes (`bg-obsidian`, `text-stone`), never raw hex.
- **Type:** display = existing `gambetta` font variable (hero, all section headings, project titles, stat numbers).
  Body = system stack `-apple-system, BlinkMacSystemFont, var(--font-switzer), system-ui, sans-serif`. Every `h2` on the
  page uses the display face.
- **Content comes from `src/lib/sanity/fetch.ts`** (seed fallback). Never hard-code project data in components. Static copy
  (headlines, CTA labels) lives in the component.
- **Images:** `ContentImage` only, with explicit `sizes`. Only the hero image has `preload`. No photo may appear twice on
  the page: pick hero, story and grid images from different projects (hero = coworking reception cover).
- **CTAs:** primary label is exactly "Get a free quote", linking to `/contact#enquiry`. Phone is `tel:` from site settings.
  WhatsApp is `wa.me/<number>?text=` from site settings. No trailing arrows on buttons.
- **Motion:** respect `prefers-reduced-motion` everywhere (no animation at all when set). GSAP only in client components,
  registered once; `motion` for interaction-triggered transitions.
- **Accessibility:** one `h1` (hero), `h2` per section with `aria-labelledby`, visible focus ring (2 px teak, 2 px offset),
  all icon-only buttons have `aria-label`, text contrast as in DESIGN.md.
- **Tests:** add/adjust `*.test.tsx` for each component marked *Test*. Keep existing tests passing; never weaken one.
- **Gate:** `npm run lint && npm test && npm run build` must pass. Do not commit.

## Section order (src/app/(site)/page.tsx)
Header → Hero → Proof (stats) → ClientMarquee → ScrollStory → SelectedWork → CtaBand → Services → Process → Founder →
Testimonials → Enquiry → Footer. Remove anything else currently on the page (v1 duplicated the hero photo in the grid and the
story — that must not come back).

## Components

### 1. SiteHeader — `components/site/site-header.tsx` (server) + `header-scroll.tsx` (client, tiny)
- Left: logo image `public/brand/logo-mark-dark.png` + wordmark `logo-wordmark-dark.png` (or a single combined `<Image>`),
  link to `/`, `alt="Braham & Sons"`. Height 28 px desktop, 24 px mobile.
- Nav: Work, Services, Studio, Journal (existing `nav-links.ts`). Active link: 2 px teak underline.
- Right (desktop ≥ md): phone number as text link, then primary button "Get a free quote".
- Mobile (< md): "Get quote" small primary button + existing `MobileMenu`.
- Sticky, makrana background, 1 px hairline bottom. 72 px tall; after 80 px of scroll it condenses to 56 px
  (`header-scroll.tsx` toggles a `data-condensed` attribute on scroll with a passive listener; CSS does the rest).
- *Test:* renders the "Get a free quote" link to `/contact#enquiry` and the `tel:` link.

### 2. Hero — `components/site/hero.tsx` (server) + `hero-intro.tsx` (client)
- Height `calc(100svh - 72px)`, min 560 px desktop. Full-bleed photo (`preload`, `sizes="100vw"`, `object-cover`).
- Obsidian panel anchored bottom-left, width 5/12 columns on desktop, aligned to the page container's left edge, content
  vertically centred, padding 48 px. Mobile: photo 45svh on top, panel below it full width, padding 24 px.
- Panel content: `h1` "Offices, cafés and homes, designed and built by one team." (display, makrana, 44→72 px);
  subline "Design, civil work, joinery and handover across Delhi NCR — one contract, one timeline." (stone, 18 px);
  buttons: primary-light "Get a free quote" (makrana fill, obsidian text) and outline-light "Call +91 89203 72862";
  mobile: full-width stacked. Line under buttons "We call back within one working day." 15 px stone.
- Scroll cue (desktop only): 1 px × 40 px makrana line bottom-centre of the photo, `aria-hidden`.
- `hero-intro.tsx`: the only page-load animation — headline lines rise 16 px and fade in, staggered 80 ms, 600 ms total,
  `power3.out`, starting after first paint. The text is in the server HTML and fully visible without JS.
- **No form in the hero.**
- *Test:* h1 text, both CTAs with correct hrefs, image has `preload`.

### 3. ProofStats — inside `hero.tsx` or `proof-stats.tsx` (server)
- From `settings.stats`. 4 columns desktop / 2×2 mobile, hairline dividers between cells (`obsidian/15`).
- Number in display face 40→56 px, label 15 px shadow. Format with existing `formatNumber`; the area stat shows as
  "1.34 lakh" with label "sq ft designed" so it never wraps (add a `compact` option to `formatNumber` if needed, with a test).
- No count-up animation.
- *Test:* "1.34 lakh" rendering.

### 4. ClientMarquee — `components/site/client-marquee.tsx` (exists; adapt)
- Label "Spaces we have designed and built for" left (desktop) / above (mobile), 15 px shadow.
- Logos from `settings.clients` in original colours, 32 px tall, 64 px gap, the list rendered twice for a seamless loop.
- Existing CSS keyframes in globals.css: 40 s linear infinite, `animation-play-state: paused` on hover/focus-within, edge
  fade with `mask-image`, no animation with reduced motion. No colour/greyscale changes on hover.
- Second copy is `aria-hidden`; logos have `alt` = client name.
- *Test:* each client name appears once in the accessible tree.

### 5. ScrollStory — `scroll-story.tsx` (server) + `scroll-story-motion.tsx` (client, exists; adapt)
- Heading "We design. We build. We deliver." on one line on desktop.
- Three beats: Design / Build / Deliver, each = one photo (from three different projects, not the hero's) + bold first word +
  one sentence (use the Stitch copy: "Every square foot is planned around workflow, natural light, and material longevity
  before a single wall is raised." / "Our in-house civil, MEP and joinery teams work directly from the drawings — no
  third-party hand-offs." / "Fixed timelines, transparent billing and a turnkey handover, ready for your team on day one.").
- Desktop ≥ 1024 px and no reduced motion: section pins for 3 × 100vh; images cross-fade, the text block swaps; a 3-segment
  progress line (not numbers) shows the active beat. Use `gsap.matchMedia()` so below 1024 px nothing pins and the beats
  render as stacked cards (photo, then text).
- *Test:* all three beats render as static content without JS.

### 6. SelectedWork — `page.tsx` section using `project-card.tsx` (server)
- `h2` "Selected work", link "See all projects" to `/work`.
- 4 featured projects (exclude the hero's project), asymmetric 12-col grid: row 1 = 7 + 5 cols, row 2 = 5 + 7 cols.
- Card: photo (hover: image scales to 1.03 over 400 ms, desktop pointer only), title (display 24 px), `TitleBlock` with
  Location and Type/Scale. **No "Project 01" labels.**
- *Test:* hero project is not in the grid.

### 7. CtaBand — `components/site/cta-band.tsx` (server, reused on other pages)
- Obsidian band, centred: display heading (prop; home: "Have a site and a deadline?"), primary-light "Get a free quote",
  outline-light "Call …", then a text link "Chat on WhatsApp" in teak-light with the WhatsApp glyph.
- Props: `title`, optional `secondary: "call" | "site-visit"`.
- *Test:* renders title and all three actions.

### 8. Services — `page.tsx` section (server)
- `h2` "Services". Four rows (from `getServices()`), each: name (display 24 px) · one-line description (shadow) · text link
  "Book a site visit" (teak) to `/contact?type=site-visit#enquiry`. Hairline between rows. Whole row is not a link.

### 9. Process — `components/site/process-steps.tsx` (server)
- `h2` "How a project runs". Five steps in an `<ol>`: Brief, Concept, Drawings, Build, Handover (this is a real sequence,
  so numbering is correct). Desktop 5 columns with a top rule; mobile vertical list. One short line under each step
  (from Stitch services screen).

### 10. Founder — `page.tsx` section (server)
- Photo left (5 cols), text right: name `h2` (display), role, bio (existing seed text). No quote marks.

### 11. Testimonials — `page.tsx` section (server)
- `h2` "Client perspectives". Three quotes from `getTestimonials()`, serif 20 px, attribution 15 px shadow, top rule each.

### 12. Enquiry — existing `EnquiryForm` (keep server action and validation)
- Section id `enquiry` (anchor target for every "Get a free quote"). Limewash background. Left: `h2` "Tell us about your
  space" + form; right column: phone, WhatsApp, email, location.
- Read `?type=` from the URL and preselect Project type ("site-visit" → "Site visit") — add the option and a test.
- Submit label "Send enquiry"; success text "Enquiry sent. We'll call you within one working day."

### 13. Footer — `site-footer.tsx` (server)
- Obsidian. Logo `logo-full-light.png` (tagline included, so no separate tagline text), nav, contact, newsletter (existing
  form), © line. Links teak-light, secondary text stone.

### 14. Floating actions — `whatsapp-button.tsx` + `mobile-cta-bar.tsx` (server)
- Desktop ≥ md: 56 px round obsidian WhatsApp button fixed bottom-right (24 px inset), `aria-label="Chat on WhatsApp"`.
- Mobile < md: fixed bottom bar 64 px, obsidian: "Call" (outline-light) | "Get a free quote" (makrana fill). Body gets
  `pb-16 md:pb-0` so the footer is never covered. The WhatsApp float is hidden on mobile.

### 15. Splash screen — NOT in this task
Designed separately (agy, Stitch); will get its own spec. Leave no placeholder for it.

## Stitch references (project `17201104712681247834`)
Home desktop `ca1171f4d6874bcc812ea77059c4e55c`, home mobile `28082069b206494bb9446f3b5b4d0a88` (all ids in `docs/design/review-v2.md`). Previews:
`docs/design/prototype/v2/`. Where this spec and a screenshot disagree, this spec wins.

## Report back
Files changed/added, which tests were added, and the exact gate output summary. Do not commit.
