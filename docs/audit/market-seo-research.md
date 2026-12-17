# Market & SEO research digest

Gathered 2026-12-18 by agy (Gemini) via live web search; reviewed by Claude. Sources are named by domain (search-redirect links removed). Treat keyword clusters as directional until checked in Google Search Console / Keyword Planner.

Verified locally: Next.js 16.5 marks `<Image priority>` deprecated in favour of `preload`.

**1. Award-Level & Top Studio Websites: Portfolio UX Patterns**
- **Morphogenesis** (India): Modular discipline split (`m.Architecture`, `m.Interiors`, `m.Homes`), typology tags (Residential/Commercial/Workplace), minimalist grids with lazy loading, and native Thought Leadership links (morphogenesis.org).
- **Studio Lotus** (New Delhi): Architecture / Interiors / Adaptive Reuse split with Hospitality, F&B, and Retail filters; hover visual previews on project indexes; monograph case studies pairing essays, material palettes, sketches, and plans (studiolotus.in, studiolotus.in).
- **Studio Ashby** (London): "Cinematic minimalism" with full-bleed imagery, near-zero UI chrome, ultra-lean nav (Projects/About/Contact/Store), and contextual consultation micro-CTAs (modulify.ai).
- **BAMO Interior Design** (Awwwards): Full-bleed background photography, editorial luxury typography, structured hierarchy, and soft *"Inquire about a project like this"* conversion triggers (awwwards.com, upsunday.co).
- **LPAS / Elite Interior Design** (Awwwards SOTD): Film-led storytelling, room-by-room grid switches, interactive galleries, and instant AJAX faceted filtering by scale, location, and Built vs. Concept (awwwards.com, awwwards.com).

**2. Delhi NCR / Noida / Gurgaon Local SEO Keyword Clusters**
- **Core Regional Hiring:** *"interior designers in Delhi NCR"*, *"architecture firms in Delhi NCR"*, *"top luxury interior designers Delhi"*, *"commercial interior designers Delhi NCR"* — high-intent service hiring (drawmagic.in, amforstudio.in).
- **Greater Noida & Noida Micro-Markets:** *"architects for residential plots in Greater Noida"*, *"interior design firms in Greater Noida West"*, *"interior designers in Noida Sector 150"*, *"commercial interior designers Sector 62 Noida"*, *"cafe and restaurant interior decorators Noida Extension"* — handover apartments, residential plots, and IT hubs (drawmagic.in, drawmagic.in).
- **Gurgaon & South Delhi Luxury/Corporate:** *"luxury interior designers Golf Course Road"*, *"architects in DLF Phase 5 Gurgaon"*, *"office interior design company Cyber City Gurgaon"*, *"builder floor interior designers South Delhi"*, *"farmhouse architects Chattarpur"* — HNI residential & corporate fit-outs (drawmagic.in, apexinfluence.in).
- **F&B / Commercial / Cost Intent:** *"restaurant interior designers Delhi NCR"*, *"cafe interior design company Gurgaon"*, *"turnkey office fit-out contractors NCR"*, *"interior design cost per square feet in Delhi NCR"* — B2B hospitality/office and late-funnel budget comparison (drawmagic.in, webquickindia.com).

**3. Schema.org Architecture & Google Caveats**
- **Entity:** `LocalBusiness` (or `HomeAndConstructionBusiness` subtype, since Schema.org lacks a dedicated `InteriorDesigner` type and `ProfessionalService` is overly broad) with `address`, `geo`, `priceRange`, `areaServed`, and `@id` (redefineyourmarketing.com, seoforinteriordesign.com).
- **Services & Case Studies:** `Service` nodes referencing studio `@id` via `provider`; portfolio pages use `Project` (inherits `CreativeWork`) or `CreativeWork`/`Article` with `ImageObject` linked via `creator`/`provider` `@id` (onedigital.co.in, seoforinteriordesign.com).
- **Caveats:** Self-serving `Review`/`AggregateRating` on `LocalBusiness`/`Organization` will not trigger organic star snippets (GBP/Maps reviews are unaffected); avoid `Product` spoofing or fake `LocalBusiness` branches in unstaffed NCR cities; all JSON-LD must match visible text (rapidxai.com, wildcatdigital.co.uk).

**4. 2026 Next.js Portfolio Image Delivery**
- **Formats & Caching:** Set `images.formats: ['image/avif', 'image/webp']` (AVIF ~20% smaller) and a long `minimumCacheTTL` (e.g., 30 days) in `next.config.ts` (nextjs.org, vercel.com).
- **Sizing & Preload:** Always pass `sizes` with `fill` to avoid `100vw` over-fetching; in Next.js 16, `priority` is deprecated in favor of `preload={true}` on the single LCP hero image only (nextjs.org, nextjs.org).
- **Blur Placeholders:** Static imports auto-populate `blurDataURL`; remote images need `placeholder="blur"` + base64 `blurDataURL` via Sanity `asset->metadata.lqip` or `plaiceholder` (nextjs.org, medium.com).
- **CDN Options:** Vercel's optimizer bills per source transformation—pre-cap raw uploads or use Cloudinary (`f_auto,q_auto,w_...` loader) or Sanity (`@sanity/image-url`) (vercel.com, pagepro.co).

DIGEST: Top Indian and global architecture sites pair chrome-minimal monograph storytelling and instant faceted filters with hyper-local NCR micro-market SEO, `LocalBusiness`+`Project` JSON-LD avoiding self-serving review markup, and AVIF/LQIP-backed Next.js 16 image pipelines.
