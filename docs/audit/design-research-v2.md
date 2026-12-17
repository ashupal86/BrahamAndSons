# Design research v2: palettes, scroll stories, 3D, fonts

Gathered 2026-12-18 by agy (Gemini) via live web search, then reviewed by Claude.

**Verified by Claude:**
- All 15 cited sites resolve; two returned HTTP 406 to the checker, not an outage. Award names and dates are **not** verified, so use the sites as references, not as credentials.
- **SF Pro:** Apple's licence allows it only for UI mock-ups on Apple platforms, so it can't be self-hosted as a web font. The site uses the `-apple-system` stack instead (see DESIGN.md › Typography).
- **GSAP:** the standard no-charge licence, effective 2025-04-30, covers all plugins (ScrollTrigger, SplitText, DrawSVG, MorphSVG) on commercial sites. It excludes only tools that compete with Webflow's visual builder. Source: gsap.com/community/standard-license.
- **Fontshare:** closed-source fonts are under ITF's Free Font License (commercial web use and self-hosting allowed); open-source ones are under SIL OFL. Source: indiantypefoundry.com/news/introducing-fontshare.
- **Package versions on npm, 2026-12-18:** gsap 3.15.1, @gsap/react 2.1.2, lenis 1.3.31, three 0.187.0, @react-three/fiber 9.8.2 (peer: react >=19 <19.4, so it works with the app's 19.3.1), @react-three/drei 10.7.9, motion 15.0.3.
- **Pangram Pangram:** its fonts need a paid web licence, so they're excluded.

### (1) Colour — 6 Material-Grounded Palettes (2025–2026)
* **Quiet Limestone & Teak** *(best with large photography)*: Makrana `#F5F5F0`, Limewash `#ECEAE5`, Raw Teak `#D98E6A`, Warm Oak `#8B6F4E`, Charcoal `#28282A`. Calm editorial gallery mood; resembles **Norm Architects** (https://normcph.com/) & **OH Architecture** (https://www.oharchitecture.com.au/).
* **Kota Slate & Brass** *(best with large photography)*: Alabaster `#F4F2EE`, Kota Stone `#535E63`, Aged Brass `#D3A725`, Muted Taupe `#C69E6D`, Iron `#212121`. Cool monolithic contrast; resembles **GKC** (https://gkc.ca/en) & **Studio Lotus** (https://studiolotus.in/).
* **Terracotta Jaali & Lime Plaster**: Chai Plaster `#FFF8E1`, Burnt Terracotta `#C85A32`, Raw Umber `#A24A3A`, Dholpur Cream `#D8B89E`, Core Iron `#212121`. Tactile craft warmth; resembles **Studio Mumbai** (https://www.studiomumbai.com/) & **Morphogenesis** (https://morphogenesis.org/). Use terracotta sparingly so photos dominate.
* **Jaisalmer Sun & Indigo**: Soft Travertine `#EFECE6`, Jaisalmer Ochre `#E4B456`, Dholpur Sandstone `#D8B89E`, Deep Indigo `#1A365D`, Espresso `#2C2A29`. High-contrast heritage luxury; resembles **House of Honey** (https://houseofhoney.com/) & **Rooshad Shroff** (https://rooshadshroff.com/). Keep indigo/ochre to accents around photography.
* **Brutalist Steel & Timber** *(best with large photography)*: Concrete Bone `#F4EFEB`, Corten Rust `#9D6556`, Forest Pine `#283635`, Smoked Bronze `#3D3935`, Structural Dark `#121E26`. Rugged architectural precision; resembles **Olson Kundig** (https://olsonkundig.com/).
* **Monochrome Terrazzo & Blueprint** *(best with large photography)*: Gallery White `#FFFFFF`, Stone Gray `#9E9A94`, Steel Gray `#8A8A86`, Blueprint Navy `#041E3F`, Ink Black `#111111`. Technical commercial clarity; resembles **Sanjay Puri Architects** (https://sanjaypuriarchitects.com/) & **Foster + Partners** (https://www.fosterandpartners.com/).

### (2) Scroll Story — 8 Award-Recognised Sites (2023–2026)
* **GKC Architecture** (https://gkc.ca/en) — Awwwards SOTD Nov 2025. Scroll drives cascading year counters, sticky reveals, and grid transitions; **GSAP ScrollTrigger + WebGL/CSS**; mobile falls back to lightweight DOM/CSS triggers.
* **OH Architecture** (https://www.oharchitecture.com.au/) — Awwwards SOTD. Inertial scroll pins horizontal "Works" galleries and image transitions; **Lenis + GSAP ScrollTrigger + WebGL**; mobile throttles/disables heavy WebGL layers in favour of GSAP DOM motion.
* **Belgrade Arbor** (https://belgradearbor.rs/) — Awwwards SOTD Oct 2026. Scroll choreographs exterior-to-interior camera fly-throughs; **Next.js + GSAP + Three.js**; mobile caps `dpr` (`<=2`), uses Draco-compressed GLBs, and disables heavy post-processing.
* **ERA (Tekta Group)** (https://era.center/) — FWA/CSSDA/Awwwards SOTD. Scroll/journey reveals volumetric 3D neighbourhood silhouettes and glowing light lines; **WebGL + Three.js**; mobile uses LOD/baked textures and DPR scaling.
* **LPAS** (https://lpas.com/) — Awwwards SOTD Oct 2026. Process-led architectural scrollytelling pairing editorial copy with layered imagery; **smooth scroll + GSAP**; mobile leans on optimised DOM image reveals.
* **STILL / FORM** (https://www.stillformstudio.in/) — Awwwards HM Nov 2026. Scroll triggers residential material/light spatial transitions; **Next.js + GSAP + Three.js**; mobile caps pixel ratio and streams compressed models progressively.
* **Sobha Privy Collection** (https://sobha-privy-collection.com/) — Awwwards Dev Award Sep 2026. Luxury real-estate scroll narrative with rich background media transitions; **WebGL/GSAP/smooth scroll**; mobile swaps heavy media for adaptive resolution assets.
* **Henge** (https://henge07.com/) — Awwwards SOTD. Tactile luxury furniture/interior scroll with surface shader transitions; **WebGL/GLSL + GSAP**; mobile strips multi-pass shaders and scales textures down.

### (3) 3D on the Web for Architecture (2026)
* **R3F + `@react-three/drei`**: Full React/WebGL control (`<Instances>`, `<Environment>`). Target **0.5–5 MB** `.glb`; strong mobile perf only with `frameloop="demand"`, `dpr={[1, 2]}`, baked lightmaps, and `<100–150` draw calls (https://threejs.org/, https://hontran.dev/).
* **Spline (`@splinetool/react-spline`)**: Designer-friendly state scenes, but adds **~200 KB+ gzipped runtime** plus unoptimised modifier overhead that often chokes mid-tier mobile GPUs (https://threejsresources.com/).
* **Gaussian Splatting (`Spark` / `gsplat.js`)**: **Spark** (https://sparkjs.dev/) integrates into Three.js on WebGL2 (~98% browser support) using `.SPZ` (~90% smaller than raw `.ply`) and `.RAD` LOD streaming; keep mobile budgets to **1M–2M splats** for 60 fps.
* **Sketchfab embed**: Zero JS bundle impact (iframe) and handles huge uploads server-side, but slow iframe boot, paid UI branding removal, and limited scroll sync (https://sketchfab.com/).
* **Pre-rendered image-sequence canvas**: Easiest photorealism via GSAP + `ctx.drawImage`, but **2–15 MB+ (AVIF/WebP)** payload and high decoded-RAM risk on Mobile Safari unless chunk-loaded.
* **Architect export & fallbacks**: Export Revit/SketchUp (FBX/OBJ/IFC) -> clean, merge materials, bake lightmaps in **Blender** -> `.glb` -> compress via `gltfpack` (https://meshoptimizer.org/) or `gltf-transform` (https://gltf-transform.dev/) using **Draco** (`KHR_draco_mesh_compression`, 70–90% smaller) or **Meshopt** (~30 KB decoder, faster mobile decode) + **KTX2** Basis textures (cuts mobile GPU VRAM crashes). Fallback on mobile/reduced-motion: disable WebGL post-processing and serve a static LCP poster image.

### (4) Display Typefaces & Licences
* **Fontshare (Indian Type Foundry)** (https://www.fontshare.com/): *Clash Display*, *Erode*, *Bespoke Serif*, *Satoshi*, *Switzer* — **100% free for commercial web use**.
* **Google Fonts** (https://fonts.google.com/): *Instrument Serif*, *Cormorant Garamond*, *Fraunces*, *Syne* — **SIL OFL 1.1**, free for commercial web/client sites.
* **Velvetyne** (https://velvetyne.fr/): *Bluu Next*, *Daubenton*, *Sporting Grotesque* — mostly **SIL OFL 1.1** (free commercial web use; verify per-font page).
* **Collletttivo** (https://www.collletttivo.it/): *Apfel Grotezk*, *Mazius Display*, *Sinistre*, *Halibut Serif* — **SIL OFL**, free commercial web use.
* **Pangram Pangram** (https://pangrampangram.com/): *Editorial New*, *Neue Montreal*, *Telegraf* — **free-to-try only** (personal/pitch/dev); live commercial websites require a paid web licence. (Other studio picks per https://fontsinuse.com/: *Octave* + *FK Grotesk*, *Fold Grotesque*.)

### (5) GSAP Licence (2026) & Motion vs GSAP in Next.js App Router
* **GSAP licence**: After Webflow's acquisition, **GSAP and all former Club GSAP plugins (`ScrollTrigger`, `ScrollSmoother`, rebuilt 50%-smaller `SplitText`, `MorphSVG`, `DrawSVG`) are 100% free for commercial client sites** (https://gsap.com/pricing); only competing visual animation-builder tools are restricted.
* **Next.js App Router division of labour**: Use **Motion** (https://motion.dev/, `motion/react` + `LazyMotion` inside `'use client'` leaves) for declarative React UI states (`AnimatePresence`, filter tabs, modals, `layout` transitions); use **GSAP** (scoped with `useGSAP()` for clean App Router unmounts) only where needed for `ScrollTrigger` pinning/scrubbing, `SplitText`, and camera/timeline choreography.

DIGEST: Neutral Indian stone/limewash palettes (Makrana, Kota, teak) with Fontshare/Google OFL display typography, free GSAP ScrollTrigger + Motion UI leaves, and Draco/Meshopt/KTX2-optimised Three.js (or Spark splats) with static mobile fallbacks give an Indian architecture firm Awwwards-grade storytelling under strict mobile performance budgets.
