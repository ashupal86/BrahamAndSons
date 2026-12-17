# Stitch prototype brief v2: Braham & Sons

This brief is for agy (Gemini) using the `stitch::*` skills. `/DESIGN.md` is the source of truth; when the two disagree, DESIGN.md wins.
The developer (ashupal86) owns the design and the client only approves. The prototype exists so the developer can pick a direction and the client can approve it.

## Projects
- Create **one Stitch project per direction**:
  - `B&S v2 — A Drawing set`
  - `B&S v2 — B Stone & light`
  - `B&S v2 — C Built`
- Create the design system for each project from its DESIGN.md direction:
  - Use that direction's palette table.
  - Fonts: the Stitch stand-ins from DESIGN.md › Typography › "In the Stitch prototype".
  - Roundness: `ROUND_FOUR` or the lowest available. Photos are square-cornered.
- Do not restate hex codes in prompts once the design system is attached.

## Screens per direction (round 1)
Stitch makes static screens, so the scroll story is shown as a **storyboard**: one screen per story beat.

| File | Device | Content |
|---|---|---|
| `{D}-01-story-1-mobile` | mobile 390 | Story beat 1: the first frame (this is also the LCP image) with the hero line "Commercial spaces and interiors, designed and built across India." and the two buttons |
| `{D}-02-story-2-mobile` | mobile | Story beat 2: the middle of the scroll story (A: walls extruding from the plan; B: the same room at golden hour with a material caption; C: the building half-assembled with one fact) |
| `{D}-03-story-3-mobile` | mobile | Story beat 3: the end of the story, handing off into Selected work |
| `{D}-04-home-desktop` | desktop 1440 | The full home page, long screen: story first frame, stats, selected work with title blocks, services list, "How a project runs" (numbered 1–5, a real sequence), founder, clients, enquiry form, footer |
| `{D}-05-project-desktop` | desktop | Project page: lead photo, display title, full title block beside the intro, image rhythm (full / pair / full), next project, CTA "Request a consultation for a similar space" |

`{D}` is the direction letter (A, B or C).

## Non-negotiables (every direction; fix any violation with `edit_screens`)
1. Palette: only that direction's tokens. No black-and-gold, no gradients, no glassmorphism, no drop shadows on photos.
2. Type:
   - The display stand-in is used **only** for the hero line and project titles. Everything else uses the Inter stand-in.
   - Sentence case. No all-caps eyebrow labels, no single highlighted word in headlines, no italic emphasis.
3. Photos: square corners, natural aspect ratio, never inside cards.
4. Text is left-aligned. The only centred element is the one-line CTA band.
5. The title block (location, type, area in sq ft, year, scope) appears on project items and the project page, framed like a drawing-sheet corner block.
6. No 01/02/03 markers except "How a project runs". No "→" in buttons. Buttons say what happens: "Request a consultation", "See the work", "Send enquiry".
7. Real copy only (below). Placeholder photography must be realistic Indian interiors and commercial architecture. Note "placeholder" in the screen description.

## Real copy
- Services:
  - Commercial architecture: corporate offices and retail developments designed with spatial intelligence.
  - Luxury interior design: high-end residential interiors crafted with premium material detailing.
  - Design & build: end-to-end management ensuring quality control and timeline precision.
  - Project consultancy: strategic planning and feasibility analysis for large-scale developments.
- Projects:
  - Modern home interior, Delhi, 3BHK apartment
  - Luxury living room, Gurgaon, villa interior
  - Corporate office workspace, Noida, 5,000 sq ft
  - Modern office interior, Delhi, startup office
  - Café interior, Delhi, coffee shop
  - Restaurant interior, Gurgaon, fine dining
- Stats: 120+ projects, 1,34,000 sq ft, 15 cities.
- Founder: Dhirendra Kumar Thakur, Founder & Principal Architect.
- Clients: DLF, Tata, Bikanerwala.
- Contact: info@brahamandsons.com · WhatsApp +91 89203 72862 · Greater Noida, India.

## Iteration rounds
- **Round 1:** the 5 screens above, per direction.
- **Rounds 2–3:** Claude reviews the PNGs against DESIGN.md and sends numbered critique notes. Apply them with `edit_screens`, or `generate_variants` when asked to explore. Keep each round's screens and do not delete earlier ones, so rounds can be compared.

## Reply format (to Claude)
Reply only with:
1. The project id and title.
2. A table with one row per screen: file name, screen id, device, screenshot download URL, HTML download URL if available, and any remaining non-negotiable violations (or "none").

Do not run shell commands, do not write files and do not delete anything.
