# Stitch prototype brief: Braham & Sons

This brief is for agy (Gemini) using the `stitch::*` skills to build the **client-approval prototype** in Google Stitch.
The source of truth is `/DESIGN.md`; if this file and `DESIGN.md` disagree, `DESIGN.md` wins.
The developer (ashupal86) owns design decisions. The prototype exists only so the client can approve it.

## Stitch project
- Name: `Braham & Sons — redesign v1`
- Design system: upload `/DESIGN.md` (V2: add as `DESIGN.md` context; V1: create a design system via `stitch::manage-design-system`).
  Do not restate hex codes in prompts once the design system is attached.
- Devices: generate every screen for **mobile (390 px)** first, then **desktop (1440 px)**.

## Non-negotiables (reject any generated screen that breaks these)
1. Palette only: ink #1E2524, kota #33403E, jaali #F7F7F4, lime #E4E5E0, brass #B08A3E (rules, focus and large accents only), brass-text #7A5B1F, muted #5B6664.
   No black-and-gold, no gradients, no glassmorphism.
2. One typeface: **Archivo**. Display uses the expanded width (wdth 125); body uses normal width. Sentence case everywhere.
   No all-caps eyebrow labels, no single highlighted word in headlines, no italics for emphasis.
3. Photographs have square corners (radius 0), keep their natural aspect ratio and sit on no cards or shadows. Buttons and inputs use a 2 px radius.
4. Text is left-aligned. The only centred element is the one-line CTA band.
5. The **title block** (location, type, area in sq ft, year, scope) is the signature component. Lay it out like the corner block of an architectural drawing sheet: a `<dl>` grid with a kota hairline frame.
6. No numbered 01/02/03 markers (the services are not a sequence), no "→" in button labels, no middle-dot meta strings except the one-line project caption.
7. Buttons say what happens: "Request a consultation", "See the work", "Send enquiry", "Chat on WhatsApp".
8. Use only real copy from the current site (below). Use realistic interior and architecture photography as placeholders, and label each one "placeholder" in the Stitch notes.

## Screens (in order)
1. **Home**
   - Sticky header: wordmark plus Work / Services / Studio / Contact.
   - Full-bleed hero photo with a thin line-drawing overlay of the same room, to show the "drawing resolves into photo" moment.
     Show it as two frames: the drawing state, then the photo state.
   - Headline bottom-left: "Commercial spaces and interiors, designed and built across India."
   - Stat row from the CMS: 120+ projects, 1,34,000 sq ft, 15 cities.
   - Selected work: 3 to 6 projects, each with an image and a compact title block.
   - Services: 4 items as a plain two-column list (Commercial architecture, Luxury interior design, Design & build, Project consultancy).
   - Clients logo row (DLF, Tata, Bikanerwala), greyscale.
   - Founder strip: Dhirendra Kumar Thakur, Founder & Principal Architect.
   - Enquiry form, then the footer.
2. **Work index** (`/work`): typology filter links (All, Homes, Offices, Cafés & restaurants, Commercial) with a brass underline on the active one.
   3/2/1-column grid of natural-ratio images. Each item has a project name and a muted caption: "Office · Noida · 5,000 sq ft · 2025".
3. **Project page** (`/work/[slug]`): large cover photo, display title, full title block beside the intro text (stacked on mobile),
   an image sequence mixing full-bleed and paired images, a lightbox state, "Next project", and the CTA "Request a consultation for a similar space".
4. **Contact** (`/contact`):
   - Labelled fields: Name, Phone, Email, Project type, Budget band (Below ₹5 Lakh / ₹5–20 Lakh / ₹20–50 Lakh / ₹50 Lakh–1 Crore / Above ₹1 Crore), Message.
   - An error state and a success state ("Enquiry sent. We'll call you within one working day.").
   - Phone, WhatsApp, a static map image and the address "Greater Noida, India".
5. **Mobile only:** the open state of the menu, plus the floating WhatsApp button (56 px, bottom-right).

## Real copy (from brahamandsons.com)
- Services:
  - Commercial architecture: corporate offices and retail developments designed with spatial intelligence.
  - Luxury interior design: high-end residential interiors crafted with premium material detailing.
  - Design & build: end-to-end management ensuring quality control and timeline precision.
  - Project consultancy: strategic planning and feasibility analysis for large-scale developments.
- Sample projects:
  - Modern home interior, Delhi, 3BHK apartment
  - Luxury living room, Gurgaon, villa interior
  - Corporate office workspace, Noida, 5,000 sq ft
  - Modern office interior, Delhi, startup office
  - Café interior, Delhi, coffee shop
  - Restaurant interior, Gurgaon, fine dining
- Email: info@brahamandsons.com · WhatsApp: +91 89203 72862

## Deliverables back to Claude
- The Stitch project URL and the screen IDs/names for each screen and device.
- Exports: one PNG per screen into `docs/design/prototype/` (named `01-home-mobile.png` and so on), plus the HTML export if available.
- A Figma hand-off note: Stitch's "Copy to Figma" is a manual step in the Stitch web UI, so list which screens are ready for it.
- A short list of every place where Stitch could not follow a non-negotiable.
