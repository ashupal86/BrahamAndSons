# Design research v2 — reference sites

Gathered 2026-12-18 by agy (Gemini) via live web search; reviewed by Claude. Owner references: architectsatelier.net, rafainterior.in.


### 1. Site Teardowns

**Owner References**
* **Architects Atelier** (`https://architectsatelier.net/`):
  * *Order:* Top nav (`Home`, `About Us`, `Projects`, `Team`, `Work With Us`, `Contact Us`) → Hero slider → About Us (founders) → Categorised services → Project galleries → `Our Collaborations` wall → `What Our Customers Say` → `Get In Touch` form + dual Greater Noida/Noida footer.
  * *CTAs:* `Give Us A Call` / direct `+91` tel links, `Get In Touch` (Name, Phone/Email, Location, Project Type), `Projects`, `Work With Us`.
  * *Trust & Portfolio:* Est. 2004/2005, named principal architects + degrees, collaborations logo wall, review block; portfolio segmented into Residential, Commercial, Healthcare, Institutional, Hospitality.
  * *Motion / Critique:* Banner slider transitions + floating quick-connect/WhatsApp trigger. **Works:** strong local NCR authority (dual addresses, phone-first). **Dated:** generic builder template feel, slider-heavy above-the-fold.
* **RAFA Interior** (`https://www.rafainterior.in/`):
  * *Order:* Sticky header → Hero slider (Slider Revolution) → Services grid (`Custom Wood Work`, `False Ceiling`, `Civil Work`, `Lighting Work`, `Paint & Art Work`) → Stats counters → Portfolio gallery/slider → Testimonials/Google reviews → Quote form → Footer (Greater Noida West).
  * *CTAs:* `Get a Free Quote` / `Request Free Quote` (repeated in header, hero, mid/end bands), `Start Project`, floating WhatsApp button.
  * *Trust & Portfolio:* `11 Years of Expertise`, `400+ Projects Delivered`, `987 Happy Clients`, `5/5` Google review badges; grid/slider of residential & cafe/boutique fit-outs.
  * *Motion / Critique:* Slider Revolution hero, count-up numbers, sticky header, WhatsApp float. **Works:** relentless quote CTA + local execution clarity. **Dated/cheap:** hyper-specific `987` client counter reads inflated, heavy carousel plugin, Gmail contact address.

**Top Indian Market Studios (NCR / Mumbai / Bengaluru)**
* **Essentia Environments** (`https://www.essentiaenvironments.com/`, Gurugram/NCR): Hero full-screen project reel → Positioning → `Design+` / `Build+` / `Furniture+` → Filterable projects (`Residences`, `Corporate Offices`, `Sales Galleries`, `Club Houses`) → Process → `Essentia Edits` press → Multi-city footer. CTAs: `Enquire`, `Book an Appointment/Consultation`, Experience Centre walk-ins. Trust: landmark NCR work (*The Camellias*, *Elan Office*), named architect testimonials. Motion: smooth fade-ins, parallax banners. **Works:** ultra-luxury material restraint.
* **Flipspaces** (`https://www.flipspaces.com/`, Mumbai/Bengaluru/NCR): Sticky header (`Get a Quote`) → Commercial hero (`Bring Spaces to Life`) → Enterprise client logo ticker → Scale counters (`10M+ sq. ft.`, `1000+ projects`) → Sector capabilities → Proprietary `VIZWALK` 3D walkthrough showcase → Portfolio → Footer. CTAs: `Get a Quote`, `Project Estimate`, `Book a Consult`, `Schedule a VIZWALK Demo`. **Works:** B2B scale proof via logos + sq ft delivered.
* **Space Matrix** (`https://www.spacematrix.com/`, Bengaluru/NCR/Mumbai): Regional corporate workplace hero → Case studies/strategy → Inline B2B lead form (Name, Email, Job Title, Company) → City studio cards. CTAs: `Discuss Your Project`, `Connect with an Expert`, `Contact Us`. **Works:** job-title/company qualification filters high-value commercial leads.
* **Talati & Partners** (`https://www.talatiandpartners.com/`, Mumbai): Luxury slider hero → `Planning from the inside out` → Typology split (`Residential`, `Commercial`) → Services → Firm/Leadership (`Noshir` & `Xerxes Talati`), Awards, Clients, Press → Journal/Videos → Contact. CTAs: understated consultation/email triggers. Trust: 50+ years, 200+ staff, iconic projects. **Works:** quiet editorial authority without cheap pop-ups.

**Awwwards Motion Benchmarks**
* **PDA Architecture** (`https://www.pda.archi/`): Nuxt + **Lenis** + **GSAP SplitText**; grid/list portfolio toggle, page-pushing menu morph, hand-drawn SVG lines, counter-directional scroll image reveals.
* **MERSI Architecture** (`https://www.mersi-architecture.com/`): Webflow + **GSAP**; lateral horizontal project scroll mimicking floor-plan movement, slow clip-path transitions, generous negative space ("quiet luxury").
* **OH Architecture** (`https://www.oharchitecture.com.au/`): **GSAP ScrollTrigger** + **Lenis** + WebGL; pinned horizontal `Works` gallery, parallax layers, draggable showcase, custom cursor; falls back to DOM-only GSAP on mobile.

---

### 2. Patterns to Adopt (Ranked) & Avoid

**Adopt**
1. **Repeated single primary CTA (`Get a free quote`)** in sticky header, hero, mid-page, and mobile bottom bar — captures hurried NCR phone visitors at every scroll depth.
2. **Direct `+91` click-to-call + WhatsApp float** — Indian commercial/HNWI leads prefer voice or sharing site plans on WhatsApp over email.
3. **Enterprise client logo marquee + SSR stats (`1,34,000 sq ft`)** — proves commercial delivery capacity without inflating client-side JS or rendering `0` in HTML (`current-site-audit.md:55`).
4. **Route-based typology filters (`/work/[typology]`) + drawing title blocks** — qualifies project scale while ranking for local commercial SEO (*"office interior designer Noida"*).
5. **Short qualification form + named founder/5-step process** — filters budget/city early and builds personal accountability for turnkey builds.
6. **One signature scroll story + calm editorial photography** — signals architectural craft without breaking the `< 1 MB` / `< 2.5 s` LCP budget (`DESIGN.md:223-228`).

**Avoid**
1. **Autoplay hero videos & Slider Revolution carousels** — current 7.8 MB video causes 14.7 s mobile LCP (`current-site-audit.md:32`).
2. **Animated "odd-number" counters (`987 clients`)** — looks fabricated to B2B/corporate decision-makers.
3. **Awwwards preloaders, custom cursors, or mobile WebGL** — delays INP/LCP on mid-tier Android phones during on-site browsing.
4. **Hero-embedded multi-field forms** — crowds photography and cheapens positioning toward mass-market portals.
5. **Black-and-gold clichés or free email domains** — erodes trust for 8-figure commercial fit-outs.

---

### 3. Market CTA Copy (8 Indian English Labels)

1. **`Get a free quote`** — Top/mid-funnel (sticky header, hero primary, mobile bar; scrolls to enquiry form).
2. **`Book a free consultation`** — Top-of-funnel (services/residential landing; low-friction first meeting).
3. **`Book a site visit`** — Mid/bottom-funnel (after process/portfolio; converts ready NCR property owners).
4. **`Talk to an architect`** — Top/mid-funnel (appeals to commercial clients wanting principal-led expertise over sales reps).
5. **`Call +91 89203 72862`** — Urgent/mobile funnel (hero secondary, sticky mobile bar; direct voice pickup).
6. **`Chat on WhatsApp`** — Any stage (floating mobile button; fast sharing of floor plans/site photos).
7. **`Discuss your project`** — Bottom-funnel (B2B enquiry section heading/button; consultative tone).
8. **`Request a quote for a similar space`** — Bottom of `/work/[slug]` (captures context-tagged leads with typology pre-selected).

---

### 4. Lightweight Motion Plan (Mobile-Safe)

* **Hero entrance:** GSAP `SplitText` line-reveal on `<h1>` only (`<= 700 ms`), LCP image server-rendered with `<Image preload>` (no `opacity: 0` wrapper). *Mobile fallback:* instant render or simple CSS `translateY` settle without `SplitText` DOM splitting.
* **Scroll-pinned story:** Desktop (`>= 768px`, no reduced motion): `next/dynamic` post-LCP `ScrollTrigger` (`pin: true`, `scrub: 0.6`) cross-fading 4–5 AVIF frames (`Design → Build → Deliver`). *Mobile fallback:* static vertical storyboard cards with natural scroll (zero pin-jacking, zero canvas memory spike).
* **Image reveals:** Motion (`LazyMotion` + `domAnimation`) `whileInView` (`once: true`, subtle `opacity`/8px rise). *Mobile fallback:* native instant paint (no `clip-path` repaints).
* **Logo marquee:** Pure CSS `@keyframes` `translate3d` loop (`animation-play-state: paused` on hover/focus) — 0 KB JS. *Reduced motion:* static wrapping grid.
* **Counters:** Server-rendered final `en-IN` numbers in HTML (never start at `0`); optional fade-in only.
* **Project hover:** Desktop `@media (hover: hover)` subtle `scale(1.02)` (`duration-500`) inside square `overflow-hidden` frame + underline shift. *Mobile fallback:* direct tap, no sticky hover state.

---

### 5. Palette Check: Stay Light vs Go Dark

**Recommendation: Stay light (Makrana-led)** for the page canvas, matching `DESIGN.md Direction B`, and treat the **white-on-black skyline logo** as an architectural stamp in a dark `#18181A` header badge or dark enquiry/footer band (inverted to charcoal-on-Makrana in the light sticky header if needed). Full dark mode risks crushing shadow/timber detail in interior photography and resembles generic black-and-gold NCR contractors.

* **Palette 1 — Refined Light (Recommended: Makrana + Obsidian Stamp):**
  * `#F5F5F0` *Makrana* (page background)
  * `#E9E7E1` *Limewash* (alternate bands, image placeholders)
  * `#18181A` *Obsidian* (body text, primary buttons, dark enquiry/footer ground, logo badge; `>15:1` on Makrana)
  * `#5A5753` *Shadow* (muted labels/title blocks; `6.6:1` on Makrana, WCAG AAA/AA)
  * `#6E5639` *Oak* (inline text links/small accents; `6.3:1` on Makrana, WCAG AA)
  * `#C07A52` *Teak* (hairlines, 2px active indicators, `>=24px` display accents only — `3.1:1` on Makrana, fails body-text AA so never use for small copy)
* **Palette 2 — Charcoal-Led Dark (Alternative if matching logo directly):**
  * `#141416` *Charcoal Black* (primary background; seamless with black-box logo)
  * `#202023` *Slate Surface* (secondary bands, inputs, title-block frames)
  * `#F5F5F0` *Makrana Bone* (primary text & primary CTA fill; `>16:1` on `#141416`)
  * `#A8A49E` *Warm Concrete* (secondary/title-block labels; `>7:1` on `#141416`, WCAG AAA)
  * `#D4956E` *Lightened Teak* (links, active borders, CTAs on dark; `>6.5:1` on `#141416` — lightened from `#C07A52` to pass AA for small text)
  * `#6E5639` *Deep Oak* (decorative hairlines only on dark; `<3:1`, non-text)

DIGEST: Keep Direction B's light Makrana (`#F5F5F0`) canvas anchored by an Obsidian (`#18181A`) logo/enquiry contrast, pair repeated Indian-market quote/call/WhatsApp CTAs with enterprise proof from Flipspaces/RAFA/Essentia, and restrict GSAP motion to a desktop-pinned scroll story with static mobile fallbacks.
