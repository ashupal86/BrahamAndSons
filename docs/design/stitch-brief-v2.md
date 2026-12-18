# Stitch brief — v2 (for agy)

Source of truth: `DESIGN.md` (v2). This brief says what to generate; DESIGN.md says how it must look.

## Project
- New Stitch project: **"B&S v2 — Makrana & obsidian"**. Do not reuse or edit the v1 projects.
- Design system: create it from DESIGN.md (`create_design_system_from_design_md` or `upload_design_md`), name
  "Makrana & obsidian". Theme: LIGHT, custom colour `#18181A`, headline `LIBRE_CASLON_TEXT`, body/label `INTER`,
  roundness as small as available. Pass the design system id to every generate call.

## Non-negotiables (check every screen)
1. Background `#F5F5F0`; dark bands `#18181A`; accent teak `#8A4F2E` (on dark `#D4956E`). No gradients, gold or cream.
2. All headings in the serif display face; body in Inter. Sentence case, no all-caps eyebrows.
3. Primary button label is exactly **"Get a free quote"**; it is visible in the header on every screen.
4. **No form in the hero.** Hero = photo + headline + subline + [Get a free quote] [Call +91 89203 72862].
5. A photo never appears twice on one screen.
6. Photographs square-cornered; no drop shadows; no icon-in-circle cards; no carousels/sliders.
7. Header logo: line-drawn skyline of five buildings above the wordmark "BRAHAM&SONS" (bold geometric wide-tracked sans).
8. Real content only (below). Never invent addresses, hours, reviews, client names or project names.

## Real content
- Phone +91 89203 72862 · email info@brahamandsons.com · Greater Noida, India · WhatsApp same number.
- Tagline: "We design. We build. We deliver."
- Stats: 120+ projects delivered · 1,34,000 sq ft designed · 15 cities · 98% client satisfaction.
- Clients (logo strip): DLF, Tata, Bikanerwala.
- Founder: Dhirendra Kumar Thakur, Founder & Principal Architect. Bio: "Driven by precision, creativity, and a vision to
  redefine modern architecture, our founder has led Braham & Sons to deliver large-scale commercial and luxury interior
  projects across India."
- Services: Commercial architecture (corporate offices and retail developments designed with spatial intelligence) ·
  Luxury interior design (high-end residential interiors crafted with premium material detailing) · Design & build
  (end-to-end management ensuring quality control and timeline precision) · Project consultancy (strategic planning and
  feasibility analysis for large-scale developments).
- Testimonials: "Braham & Sons delivered exceptional quality and precision in our commercial project. Highly professional
  team." — DLF Project Team · "Outstanding interior design and execution. The attention to detail was beyond
  expectations." — Tata Interiors Division · "They transformed our restaurant space beautifully. Elegant, functional, and
  delivered on time." — Bikanerwala Management.
- Projects: Modern Home Interior (Delhi, 3BHK apartment) · Luxury Living Room (Gurgaon, villa) · Corporate Office
  Workspace (Noida, 5,000 sq ft) · Modern Office Interior (Delhi, startup office) · Cafe Interior Design (Delhi, coffee
  shop) · Restaurant Interior (Gurgaon, fine dining) · Coworking Office Interior (Delhi NCR; reception with blue slatted
  wall and curved yellow desk, open workstations, meeting room with timber ceiling baffles, glass corridor with plants).

## Screens (in this order; desktop 1440 then mobile 390 for each)
1. **Home** — follow DESIGN.md "Home" exactly, top to bottom. Mobile: sticky bottom bar Call | Get a free quote.
2. **Work** `/work` — filter links, grid of the 7 projects with mini title blocks, closing CTA band.
3. **Project** `/work/coworking-office-interior` — follow DESIGN.md "Project"; include material swatches
   #D8D7D1 #C8C5BB #C7B89B #92928B #666761 #222320 and "Download the project brochure (PDF, 7 pages)".
4. **Services** `/services/design-and-build` — what's included, how a project runs (1–5), related projects,
   [Book a site visit] [Get a free quote].
5. **Contact** `/contact` — enquiry form (name, mobile, project type, city, budget, message) with one error state and the
   success message "Enquiry sent. We'll call you within one working day.", contact column, static map placeholder.

## Iterate
After generating, inspect each screen against the 8 non-negotiables and fix with `edit_screens` (max 2 passes per
screen). If an edit returns only an IMAGE component, re-run the edit asking for "the ENTIRE existing page, not a
standalone image".

## Report (final reply only)
Stitch project id + URL, design system id, then one row per screen: name, device, screen id, screenshot download URL,
remaining violations (or "none"). Do not delete anything. Do not run shell commands. Do not write files.
