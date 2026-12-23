# Logo Vector Trace Notes

Vectorized from `docs/brand/logo-source.jpg` (860x649 JPEG) and its 4x-upscaled raster cut-outs `brahmansons-website/public/brand/logo-mark-light.png` (1016x456) and `brahmansons-website/public/brand/logo-full-light.png` (2780x880).

## Output Summary

| File | ViewBox | Path count | Notes |
|---|---|---|---|
| `brahmansons-website/public/brand/logo-mark.svg` | `29 31 958 395` | 12 | Skyline only; `1016x456` coordinate space tightened to stroke outer bounds |
| `brahmansons-website/public/brand/logo-wordmark.svg` | `702 483 1346 112` | 11 | `"BRAHAM&SONS"` only; `2780x880` coordinate space tightened to glyph bounds |
| `brahmansons-website/public/brand/logo-full.svg` | `0 0 2780 880` | 50 | Full lockup: 12 skyline strokes + 11 wordmark glyphs + 1 tapered rule + 26 tagline glyphs |

## Measurements & Geometry

- **Skyline stroke width**: `15` px in the 4x raster coordinate space (~3.75 px in `logo-source.jpg`), with `stroke-linecap="round"` and `stroke-linejoin="round"`.
- **Skyline path structure (12 `<path>` elements)**:
  - **1 continuous monoline outline**: runs continuously from the left ground line (`37.0, 418.0`), interlocking all five buildings (`B1 -> B2 -> B3 -> B4 -> B5`) via alternating vertical walls and horizontal loop bottoms, through the angled roof of B4 (`551.0, 184.0` to `692.0, 92.0`, crossing B3's right wall at `x = 587.0`), out to the right ground line (`979.0, 418.0`).
  - **11 window ticks**: 2 on B1 (left wall), 2 on B2 (left wall), 2 on B3 (left wall), 3 on B4 (right wall, increasing in length top-to-bottom), 2 on B5 (right wall).
- **Skyline placement in `logo-full.svg`**: translated from `logo-mark.svg` by `dx = +938.0`, `dy = -7.5` (`y_ground = 410.5`, matching the slight rightward offset relative to `"BRAHAM&SONS"` where the left ground tip sits above the first `A` and the right ground tip sits above the right leg of `N`).
- **Wordmark `"BRAHAM&SONS"`**: `y = 487.0..591.0` (cap height `104.0`, curved overshoots `485.0..593.0`), bold geometric sans filled outlines (`fill="currentColor"`), vertical outer stems on `M`, flat-topped `A`, open-tail/two-counter `&`.
- **Tapered rule**: single filled spindle/lens path centered at `y = 670.0`, tapering from `0` at `x = 0.0` to `11.0` px max thickness at center (`x = 1350.0`) and back to `0` at `x = 2700.0`.
- **Tagline `"WE DESIGN. WE BUILD. WE DELIVER"`**: `y = 764.0..827.0` (cap height `63.0`, stroke weight `~11.0`), wide tracking across `x = 27.0..2755.0`.

## Source Ambiguities / Items for Overlay Verification

Because coordinates were measured visually from the raster images without programmatic pixel sampling:

1. **Corner radius vs `stroke-linejoin="round"`**: In the 4x-upscaled `logo-mark-light.png`, outer building corners show soft rounding (~7.5–10 px radius) and slight inner-corner softening from upscaling/JPEG compression. `stroke-linejoin="round"` with `stroke-width="15"` reproduces the 7.5 px outer corner radius and sharp-inner-corner geometry cleanly; if the original vector used a slightly larger outer fillet on building roofs (e.g., `rx ~ 12` px), those corners may need minor filleting.
2. **Exact sub-10px skyline coordinates & tick lengths**: Building wall X positions, overlap loop bottom Y positions (`y1_B`, `y2_B`, `y3_B`, `y4_B`), and individual window tick lengths were measured against proportional grid subdivisions and cross-checked against alignment landmarks; pixel-diff overlay against `logo-mark-light.png` may identify 2–8 px adjustments on specific walls or ticks.
3. **Wordmark & tagline font match**: `"BRAHAM&SONS"` and `"WE DESIGN. WE BUILD. WE DELIVER"` are hand-constructed geometric sans outline paths matching the proportions, weights, and tracking visible in `logo-full-light.png` rather than an exact font-file glyph extraction; subtle terminal angles (e.g., on `S`, `&`, `R`, `G`) and exact character tracking should be checked against the raster overlay.
4. **Tapered rule right endpoint**: In `logo-full-light.png`, the right tip fades out slightly before the right image border (placed at `x = 2700.0`); the exact fade-out length and curve fullness can be tuned once overlaid.
