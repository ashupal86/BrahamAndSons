# Stitch round 4 — direction B, CTA + consistency pass

Stitch project: `B&S v2 — B Stone & light` (`projects/16814882162559113573`).
Screens (final): home desktop `a0e60df736d0410bb209580c317326c1`, home mobile `be75b2376c86446f8dc4fb0828f97e5a`,
project desktop `281f28bc008644ab85555e79005db227`. Previews in `prototype/round4/`.

## What changed from the built B home (feedback 2026-12-18: weak CTA, repeated content)
- **One primary action everywhere: "Get a free quote".** In the header at all times, on the hero as
  buttons only (no form in the hero: "Get a free quote" jumps to the contact form, plus "Call +91 89203 72862"), a mid-page band ("Have a site and a deadline?"), the final enquiry form, and a sticky
  Call / Get a free quote bar on mobile. Reference: rafainterior.in (repeated quote CTA),
  architectsatelier.net (call button, collaborations wall).
- **No repeated content.** The built page used the same bedroom photo in the hero, the first grid card and the first scroll
  frame. Now each section has its own job and photo: hero = office reception, story = design / build / deliver
  (the logo tagline), selected work = 4 other projects.
- **Client logo strip** under the stats: DLF, Tata, Bikanerwala in their own colours, continuous scroll, pauses on hover.
- **Logo** in header and footer (skyline mark + BRAHAM&SONS). Files: `brahmansons-website/public/brand/`.
- **Sample project from the client PDF** (`docs/BRAHAM AND SONS....pdf`, coworking office): title block, design approach,
  material palette, gallery with lightbox, brochure download, CTA band, next project.

## Known gaps in the mockups (not design decisions)
- Stitch generated stand-in photos (and its own reception signage); the build uses the client's photos.
- Desktop "Sector 15 Residence" card image failed to render in Stitch.
- Selected-work project names other than the six real ones are placeholders; the CMS supplies real ones.
