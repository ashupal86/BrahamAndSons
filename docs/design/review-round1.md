# Round 1 review (2026-12-18)

Screens: `docs/design/prototype/round1/{A,B,C}/` (compressed previews; Stitch projects hold the originals).
Each direction was reviewed against DESIGN.md v2 and the brief's non-negotiables.

## Across all three
- **The heroes converged.** All three put the headline in a dark box over the bottom-left of a photo. That is a template, not a direction, and the hero is where the directions must differ most. Round 2 gives each direction its own hero composition.
- The shared page skeleton below the hero (stats, selected work with title blocks, services, process, founder, clients, form, footer) works in all three and stays.
- Stitch's fonts were close enough to judge (Syne for Clash, Caslon for Gambetta, Bricolage for Cabinet).

## A: Drawing set
1. Beat 1: the floor plan is a beige raster, like a scan. It should be a crisp vector line drawing (ink lines and brass dimension lines on jaali) that fills the viewport.
2. Beat 2: the isometric is small, with half the screen empty. It should fill about 70% of the viewport. The caption "From plan lines to spatial volume" is jargon; use "Walls go up from the drawing."
3. Title-block labels use colons on one screen and not on another. No colons anywhere.
4. Beat 3: Stitch baked a "Story Beat 3" caption into the photo, and the footer year says 2025.
5. Desktop hero: drop the dark box. Put the headline and buttons in 5 columns on jaali, and the photo in 7 columns with the plan's linework crossing the column boundary.

## B: Stone & light
1. The concept fails if beats 1 and 2 are different rooms. They must be the same room from the same camera, with only the light changing (morning, then low golden sun, then evening lamps).
2. Desktop and mobile hero: no dark box. Use a full-bleed photo, then the serif headline large on makrana below it, left-aligned, with a small material caption under the photo.
3. Otherwise this is the strongest round-1 direction: calm, the photos lead, and the serif works on cool white.

## C: Built
1. Generation artifacts:
   - A phone screenshot (status bar, "GREATER NOIDA | COMMERCIAL HUB" banner) was used as the hero image.
   - Debug labels: "C-02-story-2", and the all-caps "STAGE 3 | ASSEMBLY".
   - A "Home Desktop | …" strip appears on the desktop page.
   - Beat 3 rendered as a split screen with the menu drawer open.
2. Hero: no box. Use a full-bleed structural background, a large clean massing model (concrete-white with corten floor edges) and a huge bone headline across the top. Put the stats at the bottom like floor labels on a section drawing.
3. Beat 3: one clean screen (the completed building, the fact "15 cities", then the start of Selected work).

## Round 2 plan
Apply the notes above with `edit_screens` (each edit creates a new screen, so round 1 stays for comparison).

## Round 2 (Stitch edits, 2026-12-18)

- **B:** fixed. The morning and afternoon frames now show the same room with only the light changing, which is the core of the story. The headline sits on makrana below the photo, with no box. Mobile B is ready for the client.
- **A:** Stitch produced the right assets, a crisp vector floor plan and an isometric extrusion (`round2/A/A-01`, `A-02`), but returned them as image assets rather than screens. The desktop hero edit was ignored.
- **C:** a strong tower massing model, complete and half-assembled (`round2/C/C-01`, `C-02`). The desktop edit was ignored (artifact strip still there), and story 3 still contains a menu drawer.

## Round 3 (fresh generation, 2026-12-18)

- **A and C desktop heroes regenerated from scratch:** the layout is now right. A is a 5/7 split with the plan turning into the photo, and the stats row sits on hairlines. C has a huge bone headline, the model on the right, and the stats as floor labels on hairlines.
- **Image generation failed inside both screens** (broken image placeholders). For client review, composite the round-2 assets into these layouts, or show them in the coded prototype.
- **Stitch's limits are reached for this work:**
  - Edits to long desktop pages are unreliable.
  - It cannot show scroll motion.
  - The next useful iteration is a coded prototype of the chosen direction's hero and scroll story.
