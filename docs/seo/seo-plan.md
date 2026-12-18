# SEO Plan & Page-Level Copy — Braham & Sons

Prepared 2026-12-18 for [brahamandsons.com](https://brahamandsons.com). Extends [`docs/audit/market-seo-research.md`](../audit/market-seo-research.md) and addresses the SEO gaps identified in [`docs/audit/current-site-audit.md`](../audit/current-site-audit.md) using the real services, projects, and settings in [`brahmansons-website/src/content/seed.json`](../../brahmansons-website/src/content/seed.json) and the routes under `brahmansons-website/src/app/(site)/`.

> **Current baseline facts from codebase & audit:**
> - Old PHP site has 1 URL, 0 meta descriptions, 0 JSON-LD, 404 on `robots.txt` and `sitemap.xml`, and stats rendered as `0` in HTML.
> - Next.js App Router build already wires `routeMetadata` (`canonical`, `openGraph`), `businessJsonLd` (`HomeAndConstructionBusiness` in `SiteShell`), `projectJsonLd` (`CreativeWork` + `BreadcrumbList`), `postJsonLd` (`Article` + `BreadcrumbList`), `sitemap.ts`, `robots.ts`, and `journalRobots` (`noindex, follow` while `posts.length === 0`).
> - **Gaps spotted in current code (flag for implementation):** `/studio-profile` is missing from `src/app/sitemap.ts`; `/work/retail` and `/work/commercial-building` currently have 0 projects in `seed.json` (avoid indexing empty typology pages until ≥ 2 projects exist); `seed.json` lacks street address, postal code, `geo` coordinates, and social URLs needed for complete `HomeAndConstructionBusiness` + Google Business Profile parity.

---

## 1. Keyword Universe (81 Keywords across 9 Clusters)

> **Methodology note:** `Est. Relative Volume` (`High` / `Med` / `Low`) is a **directional estimate** based on live SERP density, Google autocomplete/Indian English phrasing, and NCR market demand—not exact search volume. Validate impressions and exact monthly volumes in Google Search Console and Google Keyword Planner once live.

### Cluster 1 — Office & Commercial Interiors (10)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| office interior designer in noida | Local / Commercial | `/work/office` | P1 | High | High competition: IDW Interiors, Vision Infra & Interiors, Amodini Systems, Justdial/Houzz directories |
| commercial interior designers delhi ncr | Commercial | `/work/office` | P1 | High | High: Quick Furnish, D2A Atelier, Urban Mistrii, Decovibe India, Amodini Systems |
| corporate office interior design company gurgaon | Local / Commercial | `/work/office` | P1 | High | High: Space Matrix, GroupDCA, BR Creative Designs, ANSA Interiors |
| office interior designer in greater noida | Local / Commercial | `/work/office` | P1 | Med | Medium: Devoguein, IDW Interiors, Architects Atelier, Justdial |
| startup office interior design delhi | Local / Commercial | `/work/project/modern-office-interior` | P2 | Med | Medium: Phi Designs, Amodini Systems, Reecan Interiors |
| modular office interior & workstation fit out noida | Commercial | `/work/office` | P2 | Med | Medium: Amodini Systems, Vivin Chand Design, IndiaMART |
| commercial office space planning sector 62 noida | Local / Commercial | `/work/office` | P2 | Low | Low–Med: IDW Interiors, Vision Infra (sector-specific IT park fit-outs) |
| executive cabin & conference room interior design | Commercial | `/work/project/corporate-office-workspace` | P3 | Low | Low–Med: Vivin Chand Design, Reecan Interiors |
| office renovation contractor delhi ncr | Transactional | `/services` | P2 | Med | Medium: Quick Furnish, Skyrise Construction, Reecan Interiors |
| showroom and commercial retail interior designer ncr | Commercial | `/work/retail` | P2 | Med | Medium: Atmosphere.work, Acasa Studios, Eagle Decor |

### Cluster 2 — Coworking Spaces (7)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| coworking space interior design company delhi ncr | Commercial | `/work/project/coworking-office-interior` | P1 | Med | Medium: FineArkiton, ANSA Interiors, GroupDCA, Serein Spaces |
| coworking office interior designer gurgaon | Local / Commercial | `/work/project/coworking-office-interior` | P1 | Med | Medium–High: ANSA Interiors (Workbee), FineArkiton, BR Creative Designs |
| coworking interior fit out contractor noida | Transactional | `/work/office` | P2 | Low | Low–Med: Acasa Studios, Divine Innovation, K Designs Studio |
| acoustic meeting room & phone booth office design | Informational / Commercial | `/journal` | P3 | Low | Low: Acoustic suppliers & office blogs (Interior A to Z, Flipspaces) |
| shared workspace layout & seating density planning | Informational | `/journal` | P3 | Low | Low: FineArkiton, Space Matrix thought leadership |
| flexible office and breakout lounge interior design | Commercial | `/work/project/coworking-office-interior` | P3 | Low | Low–Med: DevX / Phi Designs, Serein Spaces |
| turnkey coworking centre build out contractor india | Transactional | `/services` | P2 | Low | Low–Med: FineArkiton, Divine Innovation, Space Matrix |

### Cluster 3 — Café, Restaurant & Hospitality (10)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| cafe interior designer in delhi ncr | Commercial | `/work/hospitality` | P1 | High | High: SprintCo, Steel & Space, Atmosphere.work, Reecan Interiors |
| restaurant interior designers gurgaon | Local / Commercial | `/work/project/restaurant-interior` | P1 | High | High: Monica Khanna Designs, SWBI Architects, Furnito Interior, Shally Interior Designer |
| coffee shop interior design delhi | Local / Commercial | `/work/project/cafe-interior-design` | P1 | Med | Medium: SprintCo, Steel & Space, Ideas Interiors |
| cafe interior decorator noida extension greater noida | Local / Commercial | `/work/hospitality` | P2 | Med | Low–Med: Devoguein, local Justdial/Sulekha listings |
| fine dining restaurant interior designer delhi ncr | Commercial | `/work/project/restaurant-interior` | P2 | Med | Medium–High: Atmosphere.work, Monica Khanna Designs, Studio Lotus |
| rooftop restaurant and bar interior design gurgaon | Local / Commercial | `/work/project/restaurant-interior` | P2 | Med | Medium: SWBI Architects, Furnito Interior, Structures and Designs |
| qsr and cloud kitchen layout designer delhi ncr | Commercial | `/work/hospitality` | P2 | Low | Low–Med: SprintCo, Steel & Space |
| bistro and bakery interior fit out contractor noida | Transactional | `/work/hospitality` | P3 | Low | Low: SprintCo, Eagle Decor, local contractors |
| commercial kitchen exhaust and restaurant fire noc layout | Informational | `/journal` | P3 | Low | Low: Steel & Space, SprintCo |
| hotel and hospitality turnkey interior contractor ncr | Commercial | `/work/hospitality` | P2 | Med | Medium–High: SWBI Architects, Atmosphere.work |

### Cluster 4 — Residential & Luxury Interiors (10)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| luxury interior designer in greater noida | Local / Commercial | `/work/home` | P1 | High | Medium: Chaukor Studio, House of Perrarus, We Innovarch, Vistaar Designs |
| luxury interior designers in delhi ncr | Commercial | `/` | P1 | High | Very High: Livspace, HomeLane, Shruti Sodhi, Essentia, Talati & Partners |
| 3bhk apartment interior design delhi | Local / Commercial | `/work/project/modern-home-interior` | P1 | High | High: Studio Ezube, Interior A to Z, Livspace, HomeLane |
| villa interior designer in gurgaon | Local / Commercial | `/work/project/luxury-living-room` | P1 | High | High: The Ark Studio, Vistaar Designs, Chaukor Studio |
| builder floor interior designer south delhi | Local / Commercial | `/work/home` | P2 | Med | High: Shruti Sodhi, Interior A to Z, boutique South Delhi studios |
| residential interior designer jaypee greens greater noida | Local | `/work/home` | P2 | Low | Low–Med: Chaukor Studio, House of Perrarus, Vistaar Designs |
| bespoke bedroom and wardrobe interior design delhi ncr | Commercial | `/work/project/modern-home-interior` | P3 | Med | Medium: HomeLane, Livspace, Velmore Living |
| modern duplex and penthouse interior designer noida | Local / Commercial | `/work/home` | P2 | Med | Medium: The Ark Studio, Vistaar Designs, We Innovarch |
| farmhouse interior and architecture designer delhi ncr | Commercial | `/work/home` | P2 | Med | Medium–High: Chaukor Studio, Morphogenesis, Archigroup |
| high end home renovation turnkey contractor delhi | Transactional | `/services` | P2 | Med | Medium: Design House, Skyrise Construction, Velmore Living |

### Cluster 5 — Design & Build / Turnkey Execution (9)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| turnkey interior contractor delhi ncr | Transactional | `/services` | P1 | High | High: Quick Furnish, Amodini Systems, Divine Innovation, NG Interior |
| design and build firm in greater noida | Local / Commercial | `/` | P1 | Med | Low–Med: Architects Atelier, Pande & Associates, local contractors |
| commercial turnkey fit out contractor noida | Transactional | `/services` | P1 | Med | Medium: Vision Infra, IDW Interiors, Reecan Interiors |
| turnkey office interior execution company gurgaon | Transactional | `/services` | P1 | Med | High: FineArkiton, BR Creative Designs, Quick Furnish |
| end to end interior design and civil work contractor ncr | Transactional | `/services` | P2 | Med | Medium: NG Interior, Naksha Studio, Skyrise Construction |
| design and build vs hiring separate contractor india | Informational | `/journal` | P2 | Med | Low–Med: Design-build blogs (Quick Furnish, Archiease) |
| warm shell vs bare shell office fit out turnkey | Informational | `/journal` | P3 | Med | Low–Med: SprintCo, Aaditya Interior, Flipspaces |
| interior turnkey contractor with in house joinery noida | Commercial | `/studio-profile` | P3 | Low | Low: IDW Interiors, Divine Innovation |
| single point turnkey interior execution delhi | Transactional | `/services` | P2 | Low | Low–Med: Amodini Systems, D2A Atelier |

### Cluster 6 — Architecture & Project Consultancy (8)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| commercial architect in greater noida | Local / Commercial | `/work/commercial-building` | P1 | Med | Low–Med: Pande & Associates, Architects Atelier, City Cube Architects |
| architecture firms in delhi ncr | Commercial | `/studio-profile` | P1 | High | Very High: CP Kukreja, Morphogenesis, Studio Lotus, Archigroup |
| commercial building architect in noida | Local / Commercial | `/work/commercial-building` | P1 | Med | Medium: Space Designers International, City Cube Architects, Manomav |
| residential plot architect greater noida gnida | Local / Commercial | `/services` | P2 | Med | Low–Med: Chaukor Studio, Pande & Associates, Inception Design Cell |
| project feasibility and architectural consultancy delhi ncr | Commercial | `/services` | P2 | Low | Low–Med: CP Kukreja, Manomav, Pande & Associates |
| industrial and commercial sanction drawing architect noida | Local / Transactional | `/services` | P2 | Low | Low: Pande & Associates, Vastoco, local Greater Noida architects |
| retail and mixed use building architect delhi ncr | Commercial | `/work/commercial-building` | P3 | Low | Medium: Space Designers International, Archigroup, CP Kukreja |
| ghar ka naksha and 3d elevation architect greater noida | Local / Hinglish | `/services` | P2 | High | Medium: Naksha Studio, local Justdial listings, online plan portals |

### Cluster 7 — Location Modifiers Across All 6 NCR Cities (12)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| architects and interior designers in greater noida | Local | `/` | P1 | High | Medium: Architects Atelier, Chaukor Studio, House of Perrarus, Pande & Associates |
| best interior designer in noida sector 150 and expressway | Local | `/work/home` | P2 | Med | Medium: We Innovarch, Livspace, HomeLane, Justdial |
| interior designer in noida extension greater noida west | Local | `/work/home` | P2 | High | Medium–High: IDW Interiors, Devoguein, Livspace |
| interior design company in south delhi | Local | `/work/home` | P1 | High | Very High: Shruti Sodhi, Studio Lotus, ANSA Interiors |
| commercial interior designer in connaught place and okhla delhi | Local | `/work/office` | P2 | Med | Medium: Quick Furnish, D2A Atelier, Urban Mistrii |
| office interior designer cyber city golf course road gurgaon | Local | `/work/office` | P1 | Med | High: BR Creative Designs, FineArkiton, Space Matrix |
| interior designer in indirapuram vaishali ghaziabad | Local | `/work/home` | P2 | High | Medium: Elegant Decors, Divine Innovation, SKF Contractor |
| commercial office interior contractor ghaziabad sahibabad | Local | `/work/office` | P3 | Low | Low–Med: Divine Innovation, SKF Contractor, Justdial |
| interior designer in faridabad greater faridabad | Local | `/work/home` | P2 | Med | Medium: Serein Spaces, Reecan Interiors, Design House, Houzz |
| commercial interior designer in faridabad | Local | `/work/office` | P3 | Low | Low–Med: Reecan Interiors, Serein Spaces, Justdial |
| retail showroom interior designer noida sector 18 | Local | `/work/retail` | P3 | Low | Low–Med: Vision Infra, Acasa Studios, local contractors |
| dukan interior design and showroom renovation noida | Local / Hinglish | `/work/retail` | P3 | Med | Low–Med: IndiaMART, Justdial, local contractors |

### Cluster 8 — Cost, Rate & Price Queries (10)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| office interior design cost per sq ft in delhi ncr | Informational / Commercial | `/journal` | P1 | High | High: Quick Furnish, Amodini Systems, Flipspaces |
| cafe interior design cost in noida delhi ncr | Informational / Commercial | `/journal` | P1 | Med | Medium: Eagle Decor, SprintCo, Steel & Space |
| 3bhk interior design cost in delhi ncr noida | Informational / Commercial | `/journal` | P1 | High | High: Livstyl, Velmore Living, Interior A to Z, Poche |
| restaurant interior design cost per sq ft india | Informational | `/journal` | P2 | Med | Medium: Steel & Space, Eagle Decor, SprintCo |
| retail showroom interior design cost delhi ncr | Informational | `/journal` | P2 | Med | Medium: Eagle Decor, Aaditya Interior, Beyond Retail |
| architect fees in delhi ncr per sq ft percentage | Informational | `/journal` | P1 | High | High: Bid and Build, Vastoco, Archiease, Archaus |
| turnkey office fit out rate per sq ft gurgaon | Informational / Commercial | `/journal` | P2 | Med | Medium: Quick Furnish, FineArkiton, Flipspaces |
| 3bhk flat interior cost in greater noida west | Informational / Local | `/journal` | P2 | Med | Medium: HomeInteriors360, HeyBuddy, Livspace |
| hidden costs in interior turnkey quotation boq india | Informational | `/journal` | P3 | Low | Low–Med: Livstyl, Velmore Living, Aaditya Interior |
| ghar banane aur interior ka kharcha per sq ft noida | Informational / Hinglish | `/journal` | P3 | Med | Low–Med: Civil/home construction blogs, Justdial articles |

### Cluster 9 — Brand Queries (5)

| Keyword | Intent | Target Page | Priority | Est. Relative Volume | Difficulty Note (Who Ranks Now) |
|---|---|---|---|---|---|
| braham and sons | Navigational | `/` | P1 | Low | Low: `brahamandsons.com` and Justdial currently appear; new pages will capture sitelinks |
| braham & sons architects greater noida | Navigational / Local | `/studio-profile` | P1 | Low | Low: Clean ownership once GBP + `studio-profile` are indexed |
| braham and sons interior design portfolio | Navigational | `/work` | P2 | Low | Low: Owned by `/work` + `/work/project/[slug]` |
| dhirendra kumar thakur architect braham and sons | Navigational | `/studio-profile` | P2 | Low | Low: Unique founder entity on `/studio-profile` |
| braham and sons contact number greater noida | Navigational / Transactional | `/contact` | P2 | Low | Low: Owned by `/contact` + GBP NAP parity |

---

## 2. Page → Keyword Map & On-Page SEO Copy

> **Format rules enforced below (matching `src/app/(site)/layout.tsx` template `%s | Braham & Sons`):**
> - Every `<title>` is **≤ 60 characters** total including ` | Braham & Sons` (16 chars), so `%s` is ≤ 44 chars. *(Note: `/` sets a full title or overrides template.)*
> - Every meta description is **140–155 characters**, active voice, includes a direct CTA, and avoids keyword stuffing.
> - Every H1 fits `DESIGN.md` ("Makrana & obsidian" editorial restraint: sentence case, plain, confident, no hype, no all-caps, no exclamation marks).

| Route | Primary Keyword | Secondary Keywords | `<title>` (≤ 60 chars) | Meta Description (140–155 chars) | H1 Suggestion | OG Title / OG Description |
|---|---|---|---|---|---|---|
| `/` | architects and interior designers in greater noida | luxury interior designers in delhi ncr; design and build firm in greater noida; commercial interior designers delhi ncr | `Architects & Interior Designers Delhi NCR \| Braham & Sons` *(57)* | `Commercial architecture, office interiors and luxury homes across Noida, Greater Noida and Delhi NCR. Design-and-build by one team. Get a free quote.` *(149)* | `Offices, cafés and homes, designed and built by one team.` *(matches `DESIGN.md`)* | **OG Title:** `Braham & Sons — Architecture & Luxury Interiors across Delhi NCR`<br>**OG Desc:** `120+ commercial, hospitality and residential projects across Greater Noida, Noida, Delhi and Gurgaon. One contract, one timeline.` |
| `/work` | braham and sons interior design portfolio | commercial interior designers delhi ncr; luxury home interiors delhi ncr; hospitality interior design ncr | `Architecture & Interior Portfolio NCR \| Braham & Sons` *(53)* | `Explore completed offices, coworking spaces, cafés, restaurants and luxury homes across Delhi NCR. View project sheets or request a free quote today.` *(149)* | `Selected work across Delhi NCR` *(matches live page)* | **OG Title:** `Selected Work across Delhi NCR \| Braham & Sons`<br>**OG Desc:** `Completed corporate offices, coworking spaces, cafés, restaurants and luxury residences built across Delhi NCR.` |
| `/work/office` | office interior designer in noida | commercial interior designers delhi ncr; corporate office interior design company gurgaon; coworking office interior designer gurgaon | `Office & Coworking Interior Design NCR \| Braham & Sons` *(54)* | `Corporate office and coworking interior design in Noida, Delhi and Gurgaon. Turnkey space planning, MEP and joinery. Book a site visit with our team.` *(149)* | `Offices and coworking spaces` | **OG Title:** `Office & Coworking Interiors in Delhi NCR \| Braham & Sons`<br>**OG Desc:** `Workstations, executive cabins, acoustic meeting rooms and full MEP fit-outs delivered across Noida, Delhi and Gurgaon.` |
| `/work/home` | luxury interior designer in greater noida | 3bhk apartment interior design delhi; villa interior designer in gurgaon; builder floor interior designer south delhi | `Luxury Home & Villa Interiors Delhi NCR \| Braham & Sons` *(55)* | `Bespoke apartment, builder floor and villa interiors in Greater Noida, Gurgaon and Delhi. Crafted joinery and turnkey handover. Request a consultation.` *(151)* | `Homes and private residences` | **OG Title:** `Luxury Home & Villa Interiors in Delhi NCR \| Braham & Sons`<br>**OG Desc:** `Apartments, builder floors and villas in Greater Noida, Delhi and Gurgaon—designed and executed with custom joinery.` |
| `/work/hospitality` | cafe interior designer in delhi ncr | restaurant interior designers gurgaon; coffee shop interior design delhi; fine dining restaurant interior designer delhi ncr | `Café & Restaurant Interior Design NCR \| Braham & Sons` *(53)* | `Café, coffee shop and fine-dining restaurant interiors in Delhi NCR. Kitchen flow, lighting, acoustics and turnkey fit-outs. Get a free quote today.` *(148)* | `Cafés and restaurants` | **OG Title:** `Café & Restaurant Interiors in Delhi NCR \| Braham & Sons`<br>**OG Desc:** `Coffee shops, rooftop dining and fine-dining fit-outs built for customer flow, kitchen efficiency and atmosphere.` |
| `/work/retail` *(1)* | showroom and commercial retail interior designer ncr | dukan interior design and showroom renovation noida; retail showroom interior designer noida sector 18 | `Retail & Showroom Interior Design NCR \| Braham & Sons` *(53)* | `Retail store and showroom interior design across Noida, Greater Noida and Delhi NCR. Custom display joinery, lighting and fit-outs. Book a site visit.` *(150)* | `Retail stores and showrooms` | **OG Title:** `Retail & Showroom Interiors in Delhi NCR \| Braham & Sons`<br>**OG Desc:** `Storefronts, high-CRI product lighting and custom display millwork for showrooms across Greater Noida, Noida and Delhi.` |
| `/work/commercial-building` *(1)* | commercial architect in greater noida | commercial building architect in noida; retail and mixed use building architect delhi ncr; industrial and commercial sanction drawing architect noida | `Commercial Architecture Projects NCR \| Braham & Sons` *(52)* | `Commercial building architecture and mixed-use developments in Greater Noida, Noida and Delhi NCR. Authority drawings to build. Start an enquiry now.` *(149)* | `Commercial buildings` | **OG Title:** `Commercial Building Architecture in NCR \| Braham & Sons`<br>**OG Desc:** `Spatial planning, GNIDA/Noida Authority sanction drawings and turnkey execution for commercial developments.` |
| `/work/project/[slug]` *(template)* | `[project-type] in [city]` | `[typology] interior designer [city]`; `[area] [project-type] [city]`; `turnkey [typology] [city]` | `[Area/Descriptor] [Typology] in [City] \| Braham & Sons` *(keep `%s` ≤ 44 chars; fallback: `[Title], [City]`)* | `[Brief/scope] in [City] designed and built by Braham & Sons—[2–3 key materials/spaces]. Request a quote for a similar space.` *(clamp 140–155 chars in Sanity `seo.description`)* | `[Project Title]` *(already clean in `page.tsx`, e.g. `Corporate Office Workspace`)* | **OG Title:** Same as `<title>` without suffix (`routeMetadata` + cover image)<br>**OG Desc:** Project summary + location + key scope |
| `/work/project/corporate-office-workspace` *(worked example)* | corporate office interior design noida | 5000 sq ft office interior noida; executive cabin & conference room interior design; turnkey office interior noida | `5,000 sq ft Corporate Office in Noida \| Braham & Sons` *(53)* | `A 5,000 sq ft corporate office in Noida designed and built by Braham & Sons—lounge, timber slat walls and workstations. Request a quote for your space.` *(151)* | `Corporate Office Workspace` | **OG Title:** `5,000 sq ft Corporate Office in Noida — Braham & Sons`<br>**OG Desc:** `Lounge, workstations and timber slat panelling across 5,000 sq ft in Noida. Delivered end to end.` |
| `/services` | turnkey interior contractor delhi ncr | commercial turnkey fit out contractor noida; residential plot architect greater noida gnida; project feasibility and architectural consultancy delhi ncr | `Architecture & Turnkey Interior Services \| Braham & Sons` *(56)* | `Commercial architecture, luxury interiors, turnkey design-and-build and project consultancy across Greater Noida and Delhi NCR. Book a site visit today.` *(150)* | `Architecture, interiors and turnkey build` | **OG Title:** `Architecture & Design-Build Services \| Braham & Sons`<br>**OG Desc:** `Commercial architecture, luxury residential interiors, turnkey execution and project consultancy across Delhi NCR.` |
| `/studio-profile` | architecture firms in delhi ncr | braham & sons architects greater noida; dhirendra kumar thakur architect braham and sons; turnkey interior execution delhi | `Architecture & Design Studio in Noida \| Braham & Sons` *(53)* | `Led by Dhirendra Kumar Thakur in Greater Noida, Braham & Sons has delivered 120+ projects across Delhi NCR. Meet our studio or get a free project quote.` *(152)* | `A Greater Noida studio built on single-team delivery` | **OG Title:** `About Braham & Sons — Architects in Greater Noida`<br>**OG Desc:** `120+ projects, 1,34,000 sq ft designed across 15 cities. Meet founder Dhirendra Kumar Thakur and our five-stage delivery process.` |
| `/journal` *(2)* | office interior design cost per sq ft in delhi ncr | 3bhk interior design cost in delhi ncr noida; cafe interior design cost in noida delhi ncr; architect fees in delhi ncr per sq ft percentage | `Architecture & Interior Cost Guides \| Braham & Sons` *(51)* | `Practical notes on commercial fit-out costs, authority approvals, material choices and project stories across Delhi NCR. Read or start an enquiry now.` *(150)* | `Notes on spaces, costs and construction` | **OG Title:** `Braham & Sons Journal — Costs, Materials & Site Notes`<br>**OG Desc:** `Real-world breakdowns of NCR fit-out budgets, authority approvals, material specs and completed project stories.` |
| `/contact` | braham and sons contact number greater noida | book interior designer site visit noida; office interior quote delhi ncr; architect consultation greater noida | `Book a Site Visit or Free Quote NCR \| Braham & Sons` *(51)* | `Share your site details for offices, cafés, retail or homes in Greater Noida and Delhi NCR. Call +91 89203 72862 or send an enquiry for a 1-day callback.` *(153)* | `Tell us about your space` *(matches live page)* | **OG Title:** `Get a Free Quote or Book a Site Visit \| Braham & Sons`<br>**OG Desc:** `Greater Noida studio serving Noida, Delhi, Gurgaon, Ghaziabad and Faridabad. We call back within one working day.` |

*(1) Note on `/work/retail` and `/work/commercial-building`: `seed.json` currently has 0 projects for `retail` and `commercial-building`. Keep these routes `noindex, follow` until at least 2 real projects are published in each category, or publish those projects before requesting indexing.*  
*(2) Note on `/journal`: `src/lib/seo/journal-metadata.ts` already returns `{ index: false, follow: true }` when `posts.length === 0`, automatically switching to indexable once the first article is published.*

---

## 3. Journal Content Plan (12 Articles)

Each article targets high-intent informational/cost queries in NCR, builds topical authority for commercial + luxury residential work, and channels readers to service/portfolio pages and `/contact`.

1. **Office Interior Design Cost per Sq. Ft. in Delhi NCR (2026 Breakdown)**
   - **Target keyword:** `office interior design cost per sq ft in delhi ncr`
   - **Search intent:** Informational / Commercial comparison
   - **Outline:**
     - Real NCR brackets by tier: Essential (₹1,200–₹2,000/sq ft), Mid-range corporate (₹2,000–₹3,500/sq ft), Luxury executive (₹3,500+/sq ft)
     - Cost split across civil/ceilings, MEP/HVAC, workstations/joinery, and acoustics
     - City differences: Grade-A Gurgaon landlord rules vs Noida/Greater Noida IT parks vs Delhi retrofits
     - Common exclusions in per-sq-ft quotes (GST, IT/AV hardware, loose seating, society deposits)
     - How to read an itemised BOQ before signing a turnkey contract
   - **Internal links:** `/work/office`, `/work/project/corporate-office-workspace`, `/services#design-and-build`, `/contact?type=office#enquiry`

2. **Café & Coffee Shop Interior Design Cost in Noida and Delhi NCR**
   - **Target keyword:** `cafe interior design cost in noida delhi ncr`
   - **Search intent:** Informational / Pre-lease budgeting
   - **Outline:**
     - Per-sq-ft fit-out ranges: QSR/Essential (₹1,200–₹2,000), Themed Café (₹2,000–₹3,500), Specialty Lounge (₹3,500–₹5,000+)
     - Worked 900 sq ft budget example (~₹18–22 lakh fit-out + separate kitchen/HVAC buffer)
     - Raw shell vs warm shell handovers in Noida & Greater Noida high streets
     - Why commercial kitchen exhaust, grease traps, and Fire NOC must be scoped before civil work
     - Lighting, counter ergonomics, and durable finishes for high footfall
   - **Internal links:** `/work/hospitality`, `/work/project/cafe-interior-design`, `/services#design-and-build`, `/contact?type=hospitality#enquiry`

3. **3BHK & Villa Interior Design Cost in Greater Noida, Noida and Gurgaon**
   - **Target keyword:** `3bhk interior design cost in delhi ncr noida`
   - **Search intent:** Informational / Budgeting
   - **Outline:**
     - Carpet-area vs super-built-up area (why comparing lump sums misleads homeowners)
     - Realistic 3BHK turnkey tiers: Essential (₹8.5–13 lakh), Standard (₹14–24 lakh), Bespoke Luxury (₹25–40+ lakh)
     - Room-by-room drivers: modular kitchen (25–30%), wardrobes (~30%), living/false ceiling, civil/electrical
     - Society RWA rules, lift charges, and working-hour limits across Gurgaon, Noida Expressway, and Greater Noida West
     - Hardware & board specification checklist (IS:710 BWP ply, Hettich/Hafele fittings, GST clarity)
   - **Internal links:** `/work/home`, `/work/project/modern-home-interior`, `/work/project/luxury-living-room`, `/contact?type=home#enquiry`

4. **Architect Fees in Delhi NCR: Per Sq. Ft., Percentage & What Is Included**
   - **Target keyword:** `architect fees in delhi ncr per sq ft percentage`
   - **Search intent:** Informational / Evaluation
   - **Outline:**
     - Three fee structures explained: per-sq-ft drawings (₹15–₹150+/sq ft), percentage of construction cost (COA 5–10% range), and fixed lump sum
     - What architectural fees cover vs separate structural, MEP, and statutory sanction fees
     - Navigating Noida Authority, GNIDA, MCD, DDA, and DTCP approval drawings
     - When design-only makes sense vs rolling fees into a design-and-build contract
   - **Internal links:** `/services#commercial-architecture`, `/services#project-consultancy`, `/studio-profile`, `/contact`

5. **Design-and-Build vs Hiring Separate Architect and Contractor in India**
   - **Target keyword:** `design and build vs hiring separate contractor india`
   - **Search intent:** Informational / Commercial decision
   - **Outline:**
     - Where traditional three-party projects stall (finger-pointing between drawings, site contractor, and vendor delays)
     - How single-contract design-and-build locks scope, BOQ accountability, and handover dates
     - Cost predictability: why "lowest contractor quote" often inflates via mid-project variations
     - Best fit by project type: time-sensitive offices, restaurants, and turnkey residences
   - **Internal links:** `/services#design-and-build`, `/studio-profile`, `/work`, `/contact`

6. **Warm Shell vs Bare Shell Commercial Spaces: What NCR Tenants Must Check Before Leasing**
   - **Target keyword:** `warm shell vs bare shell office fit out turnkey`
   - **Search intent:** Informational / Commercial due diligence
   - **Outline:**
     - Exact checklist of what landlords supply in bare shell vs warm shell spaces in Noida, Gurgaon, and Delhi
     - Hidden capex traps: base HVAC tonnage, electrical kVA load, wet points, and washroom shafts
     - Impact on fit-out timeline (4–6 extra weeks for bare shell civil & MEP)
     - How a pre-lease feasibility walkthrough saves rent-free period burn
   - **Internal links:** `/services#project-consultancy`, `/work/office`, `/work/hospitality`, `/contact`

7. **Designing a High-Yield Coworking Space: Zoning, Acoustics & MEP Density**
   - **Target keyword:** `coworking space interior design company delhi ncr`
   - **Search intent:** Informational / B2B operator research
   - **Outline:**
     - Balancing revenue seats (hot desks + private cabins) with breakout lounges that retain members
     - Practical acoustic control: glass partition STC ratings, ceiling baffles, and phone booths
     - Sizing HVAC and power/data drops for fluctuating peak occupancy
     - Walkthrough of material durability (carpet tiles, timber slats, laminate specs) from our NCR coworking project
   - **Internal links:** `/work/project/coworking-office-interior`, `/work/office`, `/services#design-and-build`, `/contact?type=office#enquiry`

8. **Restaurant & Fine-Dining Fit-Outs in NCR: Kitchen Flow, Fire NOC & Acoustics**
   - **Target keyword:** `restaurant interior design cost per sq ft india`
   - **Search intent:** Informational / Hospitality planning
   - **Outline:**
     - Front-of-house covers per sq ft vs back-of-house kitchen circulation
     - Exhaust routing, fresh-air makeup, grease traps, and commercial power requirements
     - Fire safety compliance and mall/high-street landlord fit-out manuals in Gurgaon and Delhi
     - Acoustic dampening and layered evening lighting for dining comfort
   - **Internal links:** `/work/project/restaurant-interior`, `/work/hospitality`, `/services`, `/contact?type=hospitality#enquiry`

9. **Building on a Residential Plot in Greater Noida (GNIDA) & Noida: Bylaws, FAR & Climate**
   - **Target keyword:** `residential plot architect greater noida gnida`
   - **Search intent:** Local / Informational
   - **Outline:**
     - Setbacks, ground coverage, FAR, and stilt-parking rules under GNIDA and Noida Authority
     - Designing for North Indian extremes: deep overhangs, glazing orientation, and roof insulation
     - Proportioning large villa and duplex volumes so living rooms do not feel cavernous
     - Timeline from sanction drawings to structural completion and interior handover
   - **Internal links:** `/work/home`, `/work/project/luxury-living-room`, `/services#commercial-architecture`, `/contact?type=home#enquiry`

10. **Retail & Showroom Interior Design Cost and Layout Checklist for Delhi NCR**
    - **Target keyword:** `retail showroom interior design cost delhi ncr`
    - **Search intent:** Informational / Commercial
    - **Outline:**
      - Fit-out ranges from ₹1,200–₹2,000/sq ft (essential) to ₹3,500–₹8,000+/sq ft (luxury jewellery/flagship)
      - Why custom display millwork (35–50% of budget) and high-CRI track lighting drive sales
      - Storefront glazing, signage rules, and mall security-deposit compliance
      - How to phase fast-turnaround showroom refits without losing peak trading weeks
    - **Internal links:** `/work/retail`, `/services#design-and-build`, `/contact?type=retail#enquiry`

11. **7 Hidden Costs in Interior Turnkey Quotations (and How to Audit a BOQ)**
    - **Target keyword:** `hidden costs in interior turnkey quotation boq india`
    - **Search intent:** Informational / Consumer protection
    - **Outline:**
      - Why vague "per sq ft" estimates break down once site execution begins
      - Checking ply grades (MR vs BWR vs IS:710 BWP), edge-banding, and hardware brands
      - Spotting omitted items: GST (18%), demolition/debris disposal, civil waterproofing, lighting fixtures
      - Milestone-linked payment schedules and snag-list sign-offs before final retention release
   - **Internal links:** `/services#design-and-build`, `/studio-profile`, `/work`, `/contact`

12. **Ghar ka Naksha to Handover: Step-by-Step Timeline for Homes & Commercial Floors in NCR**
    - **Target keyword:** `ghar ka naksha and 3d elevation architect greater noida`
    - **Search intent:** Local / Hinglish informational
    - **Outline:**
      - Stage 1–2: Brief, site measurement, Vastu-aligned 2D naksha, and 3D views (weeks 1–3)
      - Stage 3: Structural, electrical, plumbing, and sanction working drawings (weeks 4–6)
      - Stage 4–5: Civil work, factory joinery, site finishing, and final snag-free handover
      - Typical durations for a 3BHK apartment (10–14 weeks) vs commercial office (6–10 weeks) vs ground-up build
   - **Internal links:** `/studio-profile`, `/services`, `/work/home`, `/contact`

---

## 4. Google Search Console & Google Business Profile Checklist

### A. Google Search Console (GSC) Setup

1. **Property Type — Choose Domain Property (Recommended):**
   - Add `brahamandsons.com` as a **Domain** property in [Google Search Console](https://search.google.com/search-console) rather than a URL-prefix property, so `http`, `https`, `www`, and apex `brahamandsons.com` traffic consolidate under one property.
   - **Hostinger DNS TXT Verification Steps:**
     1. Copy the `google-site-verification=...` TXT string generated by GSC.
     2. Log in to **Hostinger hPanel** → **Domains** (or Website Dashboard) → **Manage** → **DNS / Name Servers** / **DNS Zone Editor**.
     3. Add a record: **Type** = `TXT`, **Name / Host** = `@`, **TXT Value** = pasted `google-site-verification=...` token, **TTL** = default (e.g. `14400`).
     4. Wait 5–10 minutes for DNS propagation and click **Verify** in GSC. Keep the TXT record permanently in DNS.
2. **HTML Meta-Tag Fallback (Next.js App Router):**
   - If DNS access is delayed (or for an additional URL-prefix property), add `verification: { google: process.env.GOOGLE_SITE_VERIFICATION }` inside `generateMetadata()` in `brahmansons-website/src/app/(site)/layout.tsx` (or root `app/layout.tsx`).
   - Next.js automatically renders `<meta name="google-site-verification" content="..." />` in `<head>`. Store the token in `.env.local` and Vercel/host env vars as `GOOGLE_SITE_VERIFICATION` (also document in `.env.example`, per `AGENTS.md`).
3. **Submit Sitemap & Fix Current Sitemap Gap:**
   - Submit `https://brahamandsons.com/sitemap.xml` under **Sitemaps** in GSC.
   - **Action item in codebase before launch:** `brahmansons-website/src/app/sitemap.ts` currently omits `/studio-profile` from `staticRoutes`, and includes `/work/retail` and `/work/commercial-building` even though both have 0 projects in `seed.json`. Add `/studio-profile` to `sitemap.ts` and withhold empty typology URLs (or seed ≥ 2 projects per typology) before submission.
4. **URL Inspection & Indexing Requests (Launch Day):**
   - Run **URL Inspection** → **Test Live URL** → **Request Indexing** on key commercial pages:
     - `/`
     - `/work`, `/work/office`, `/work/home`, `/work/hospitality`
     - `/work/project/corporate-office-workspace`, `/work/project/coworking-office-interior`, `/work/project/restaurant-interior`
     - `/services`, `/studio-profile`, `/contact`
5. **301 Redirects from Old PHP Site:**
   - Legacy URLs identified in [`docs/audit/current-site-audit.md`](../audit/current-site-audit.md) and already configured in `brahmansons-website/next.config.ts`:
     - `/index.php` → `/` (`301` permanent)
     - `/sendmail.php` → `/contact` (`301` permanent)
     - `/images/:path*` → `/work` (`301` permanent)
   - Additional legacy assets/paths to verify after cutover in GSC:
     - `/images/favicon.png` (returned 404 on old site — ensure Next.js `app/icon.png` or `public/` favicon resolves `200`).
     - Verify `http://` and `https://www.brahamandsons.com` both 301-redirect cleanly to canonical `https://brahamandsons.com` at the host/CDN layer.
     - Check GSC **Pages → Not found (404)** after week 1 for any old anchor/query URLs or hotlinked image paths.
6. **Core Web Vitals Report:**
   - Monitor both **Mobile** and **Desktop** reports in GSC (**Experience → Core Web Vitals**), targeting the `DESIGN.md` budget: LCP < 2.5 s, INP < 200 ms, CLS < 0.05 (fixing the legacy 14.7 s mobile LCP).
7. **Weekly Monitoring Routine (15 mins every Monday):**
   - **Performance (Queries & Pages):** Track impressions, clicks, CTR, and avg. position for NCR city + typology terms (e.g., `office interior designer in noida`, `luxury interior designer greater noida`). Flag pages with high impressions but < 2% CTR for `<title>`/meta description refinement.
   - **Indexing / Coverage:** Watch for unintended `noindex` tags, canonical mismatches, soft 404s on empty typologies, or redirect errors.
   - **Enhancements / Rich Results:** Verify `Organization`/`LocalBusiness` and `BreadcrumbList` parse cleanly without structured data errors.

### B. Google Business Profile (GBP) — Biggest Local Pack Lever

Local 3-Pack rankings in Greater Noida, Noida, and NCR depend heavily on GBP accuracy, categories, photos, and review velocity.

- **Business Name & NAP Consistency:**
  - Use exact legal/brand name: **Braham & Sons** (do **not** keyword-stuff e.g. "Braham & Sons Best Interior Designer Noida", which risks suspension).
  - Publish the exact studio street address, Greater Noida sector, PIN code, and `+91 89203 72862` identically across GBP, `/contact`, the site footer, and `HomeAndConstructionBusiness` JSON-LD. *(Note: `seed.json` currently stores only city/region/country without street, postal code, or `geo` coordinates—fill these before launch.)*
  - Configure **Service Areas** explicitly in GBP: Greater Noida, Noida, New Delhi, Gurugram (Gurgaon), Ghaziabad, Faridabad. (Only display the physical pin if clients can visit the studio during posted hours; otherwise use Service-Area Business settings per Google guidelines.)
- **Categories:**
  - **Primary Category:** `Architecture firm` *(or `Interior designer` if interior fit-out enquiries dominate; `Architecture firm` aligns with founder Dhirendra Kumar Thakur's role as Principal Architect and covers commercial architecture + interiors)*.
  - **Secondary Categories:** `Interior designer`, `Interior architect office`, `Interior construction contractor`, `Architectural designer`, `General contractor`.
- **Services List (GBP Dashboard):**
  - Populate every service from `seed.json` plus high-intent sub-services:
    - *Commercial Architecture* (Corporate offices, commercial buildings, GNIDA/Noida sanction drawings)
    - *Luxury Interior Design* (3BHK/4BHK apartments, villas, builder floors)
    - *Design & Build (Turnkey Execution)* (Civil, MEP, HVAC, custom joinery, handover)
    - *Office & Coworking Interiors* (Workstations, acoustic meeting rooms, reception)
    - *Café & Restaurant Interiors* (Coffee shops, fine dining, QSR fit-outs)
    - *Retail & Showroom Interiors*
    - *Project Consultancy* (Feasibility, warm-shell evaluation, BOQ planning)
- **Photo Guidance:**
  - Upload real completed photography only (minimum 720×720 px, crisp, true-to-life, no stock Unsplash images, no heavy watermarks).
  - Organise uploads into GBP categories: **Studio & Team** (founder portrait in studio, site visits, plan reviews), **Work by Typology** (offices, coworking, cafés, restaurants, residences), and **Before & After** site transformations.
  - Maintain a **cadence of 3–5 new photos per month** plus bi-weekly **Google Posts** linking to new `/work/project/...` case studies or `/journal/...` cost guides.
- **Review-Request Flow:**
  - **When:** Send within 1–2 weeks after project handover (once the client has settled into the office, café, or home).
  - **How:** Send the direct **shortened GBP Review Link** via WhatsApp from `+91 89203 72862`—never ask clients to "search for us on Google".
  - **Prompt (natural, non-scripted):** Ask them to mention the project type and city (e.g., *"a quick note on your Noida office / Greater Noida home experience helps local clients find us"*).
  - **Owner Replies:** Reply to every review within 24–48 hours referencing the delivered scope and city naturally. Seed the GBP **Q&A** section with 4–5 real client questions (turnkey vs design-only, NCR service cities, timelines, site visit process).

---

## 5. Structured Data Review (Schema.org)

Per [`docs/audit/market-seo-research.md`](../audit/market-seo-research.md), schema.org has no dedicated `InteriorDesigner` type, and self-serving `Review`/`AggregateRating` on `LocalBusiness` does not earn organic review stars. All JSON-LD must mirror visible page content.

| Route | Schema.org Types | Current Status in Codebase | Fields to Populate from `seed.json` / Sanity & Recommended Additions |
|---|---|---|---|
| **All routes** (`SiteShell`) | `HomeAndConstructionBusiness` (subtype of `LocalBusiness`) | Wired via `businessJsonLd(settings)` in `src/lib/seo/jsonld.ts` | **Currently wired:** `name` (`siteSettings.name`), `url`, `telephone` (`siteSettings.phone`), `email` (`siteSettings.email`), `address` (`street`, `locality`, `city`, `region`, `postalCode`, `country`), `geo` (`lat`, `lng`), `areaServed` (`siteSettings.areasServed`), `sameAs` (`socials`).<br>**Add / fill in `seed.json` & `businessJsonLd`:** `@id: "https://brahamandsons.com/#studio"`, `logo` / `image` (brand mark + studio photo), `founder` (`@type: "Person"`, `name: siteSettings.founder.name`, `jobTitle: siteSettings.founder.role`), `priceRange` (`"₹₹₹"`), `openingHoursSpecification`, and fill `address.street`, `address.postalCode`, `geo` (`lat`/`lng`), and `socials` (add Ghaziabad & Faridabad to `areasServed`). |
| `/` (Home) | `WebSite` + `HomeAndConstructionBusiness` | `HomeAndConstructionBusiness` via `SiteShell` | Add `WebSite` (`name: siteSettings.name`, `url`) referencing `publisher: { "@id": "https://brahamandsons.com/#studio" }`. **Do not** add `AggregateRating` or `Review` schema for the 3 client testimonials (DLF, Tata, Bikanerwala) on `LocalBusiness`, as Google ignores self-serving local review markup. |
| `/work` & `/work/[typology]` | `CollectionPage` + `ItemList` + `BreadcrumbList` | None currently on `/work` or `/work/[typology]` | Add `CollectionPage` + `BreadcrumbList` (`Home` → `Work` → `[Typology Label]`) and an `ItemList` of visible project URLs (`position`, `url`, `name` from `projects[]`). |
| `/work/project/[slug]` | `CreativeWork` + `BreadcrumbList` | Wired via `projectJsonLd(project)` in `src/lib/seo/jsonld.ts` | **Currently wired:** `name` (`project.title`), `description` (`project.summary`), `url`, `dateCreated` (`project.year`), `locationCreated` (`project.city`), `image` (`project.cover.url`), plus `BreadcrumbList` (`Home` → `Work` → `[project.title]`).<br>**Recommended upgrades:** Add `creator: { "@id": "https://brahamandsons.com/#studio" }`, `genre` / `additionalType` (`typologyLabels[project.typology]`), `keywords` (typology + city + scope), and expand `BreadcrumbList` to 4 levels (`Home` → `Work` → `[Typology]` → `[project.title]`). |
| `/services` | `Service` (×4) + `BreadcrumbList` *(and optional `FAQPage` — see note)* | None currently on `/services` | Emit one `Service` node per entry in `seed.json` `services[]` (`Commercial Architecture`, `Luxury Interior Design`, `Design & Build`, `Project Consultancy`): `name` (`service.title`), `description` (`service.summary`), `url: "https://brahamandsons.com/services#<slug>"`, `serviceType`, `provider: { "@id": "https://brahamandsons.com/#studio" }`, `areaServed: siteSettings.areasServed`.<br>**`FAQPage` note:** Google **retired FAQ rich results** in Search (restricted in Aug 2023; developer docs updated May 2026 confirming FAQ rich results no longer appear). Adding visible FAQs on `/services` (scope, fees, NCR coverage, timelines) is great for users and LLM clarity, and valid `FAQPage` markup is harmless if added, but **do not** add `FAQPage` expecting expandable SERP accordions. |
| `/studio-profile` | `AboutPage` + `Person` + `BreadcrumbList` | None currently on `/studio-profile` | `AboutPage` referencing `mainEntity: { "@id": "https://brahamandsons.com/#studio" }`, nested `Person` for `siteSettings.founder` (`name`, `jobTitle`, `description`, `image`), and `BreadcrumbList` (`Home` → `Studio`). |
| `/journal` & `/journal/[slug]` | `Blog` / `CollectionPage` (`/journal`); `Article` + `BreadcrumbList` (`/journal/[slug]`) | `Article` + `BreadcrumbList` wired via `postJsonLd(post)` | Keep `postJsonLd` and add `author` (`siteSettings.founder.name` or studio `@id`), `publisher: { "@id": "https://brahamandsons.com/#studio" }`, and `mainEntityOfPage`. |
| `/contact` | `ContactPage` + `BreadcrumbList` | None currently on `/contact` | `ContactPage` referencing `mainEntity: { "@id": "https://brahamandsons.com/#studio" }` and `BreadcrumbList` (`Home` → `Contact`), mirroring phone, email, and Greater Noida location. |

---

## 6. Sources

Every competitor, rate benchmark, and platform guideline referenced above is drawn from the files in this repo and live web searches executed on 2026-12-18:

- **Internal repo baselines:**
  - [`docs/audit/current-site-audit.md`](../audit/current-site-audit.md) — Legacy PHP stack, Lighthouse mobile/desktop scores, 10.6 MB weight, missing SEO tags, 404 assets.
  - [`docs/audit/market-seo-research.md`](../audit/market-seo-research.md) — Earlier competitor UX patterns (Morphogenesis, Studio Lotus, Studio Ashby, BAMO, LPAS), NCR micro-market clusters, and schema caveats.
  - [`brahmansons-website/src/content/seed.json`](../../brahmansons-website/src/content/seed.json) — Braham & Sons services, 7 seeded projects, stats, founder bio, and client testimonials.
  - [`brahmansons-website/src/lib/seo/jsonld.ts`](../../brahmansons-website/src/lib/seo/jsonld.ts) & [`brahmansons-website/src/app/sitemap.ts`](../../brahmansons-website/src/app/sitemap.ts) — Existing structured data and sitemap implementation.
- **Office, commercial & coworking NCR competitors:**
  - Vision Infra & Interiors (`https://visioninfrainteriors.com`) — Turnkey office fit-outs in Noida (Sectors 62, 63, 18) & Greater Noida.
  - IDW Interiors (`https://idwinteriors.com`) — Corporate/biophilic office interiors & in-house woodwork across Noida, Noida Extension & Greater Noida.
  - Devoguein (`https://devoguein.in`) — Commercial offices, retail & sales lounges in Noida Extension / Greater Noida West.
  - Amodini Systems (`https://amodinisystems.com`) — Corporate & MSME office interior execution in Noida & Delhi NCR.
  - Quick Furnish (`https://quickfurnish.co`) — Turnkey commercial fit-out cost tiers (₹1,200–₹3,500+/sq ft) across Delhi NCR.
  - Vivin Chand Design (`https://vivindesign.com`), D2A Atelier (`https://d2aatelier.com`), Urban Mistrii (`https://urbanmistrii.com`), Decovibe India (`https://decovibeindia.com`), Reecan Interiors (`https://reecan.in`), Skyrise Construction (`https://skyriseconstruction.in`) — Delhi NCR commercial & office interior competitors.
  - ANSA Interiors (`https://ansainteriors.com`), GroupDCA (`https://groupdca.in`), FineArkiton (`https://finearkiton.com`), Divine Innovation (`https://divineinnovation.com`), BR Creative Designs (`https://brcreative.co.in`), Serein Spaces (`https://sereinspaces.com`), K Designs Studio (`https://kdesignsstudio.in`), Phi Designs via DevX (`https://devx.work`) — Coworking & workspace fit-out competitors across Gurgaon and NCR.
- **Café, restaurant & retail NCR competitors + pricing benchmarks:**
  - Eagle Decor (`https://eagledecor.in`) — Café (₹1,200–₹5,000+/sq ft) and retail showroom (₹1,200–₹8,000+/sq ft) interior cost tiers in Delhi NCR.
  - SprintCo (`https://sprint-co.com`) — F&B, café & QSR design-and-build in Delhi, Gurgaon, Noida, Faridabad; raw vs warm shell exclusions.
  - Steel & Space (`https://steelandspace.in`) — Café fit-out example (~₹18–22 lakh for ~900 sq ft) & back-of-house kitchen/exhaust planning.
  - Aaditya Interior (`https://aadityainterior.com`) & Beyond Retail (`https://beyondretail.co`) — Carpet vs super-built-up pricing, retail exclusions & BOQ comparisons.
  - Atmosphere (`https://atmosphere.work`), SWBI Architects (`https://swbiarchitects.com`), Monica Khanna Designs (`https://monicakhannadesigns.com`), Furnito Interior (`https://furnito.in`), Shally Interior Designer (`https://shallyinteriordesigner.com`), Structures and Designs (`https://structuresanddesigns.com`), Ideas Interiors (`https://ideas.org.in`) — Gurgaon & NCR hospitality/retail competitors.
- **Residential, Ghaziabad/Faridabad & architecture competitors + fee benchmarks:**
  - Chaukor Studio (`https://chaukorstudio.com`), House of Perrarus (`https://houseofperrarus.in`), Architects Atelier (`https://architectsatelier.net`), We Innovarch (`https://weinnovarch.com`), The Ark Studio (`https://thearkstudio.co.in`), Vistaar Designs (`https://vistaardesigns.com`) — Luxury residential & villa architects/designers in Greater Noida & NCR.
  - Pande & Associates (`https://pandeassociates.in`), Space Designers International via BestArchitect (`https://bestarchitect.in`), Acasa Studios (`https://acasastudios.in`), City Cube Architects (`https://citycubearchitects.com`), CP Kukreja Architects (`https://cpkukreja.com`), Manomav (`https://manomav.com`), Inception Design Cell (`https://inceptiondesigncell.com`) — Commercial building & authority-sanction architects in Noida / Greater Noida / NCR.
  - Elegant Decors (`https://elegantdecors.in`), SKF Contractor (`https://skfcontractor.in`), Design House (`https://designhouse.co.in`) — Ghaziabad & Faridabad residential/commercial interior competitors.
  - HeyBuddy (`https://heybuddy.chat`), Livstyl (`https://livstyl.in`), Velmore Living (`https://velmoreliving.com`), Poche (`https://poche.co.in`), Interior A to Z (`https://interioratoz.com`), HomeInteriors360 (`https://homeinteriors360.com`), Studio Ezube (`https://studioezube.com`), Naksha Studio (`https://nakshastudio.com`), NG Interior (`https://nginterior.com`) — 3BHK NCR cost benchmarks (₹8.5L–₹40L+), BOQ checklists & Hinglish/turnkey terminology.
  - Bid and Build (`https://bidandbuild.in`), Vastoco (`https://vastoco.in`), Archiease (`https://archiease.com`), Archaus (`https://archaus.in`), Council of Architecture (`https://coa.gov.in`) — Architect fee structures in Delhi NCR (per-sq-ft & 5–10% construction cost models).
- **Technical SEO, GSC, GBP & Schema references:**
  - Google Search Central / Support (`https://search.google.com/search-console`, `https://google.com`) — GSC domain verification, GBP naming/SAB/photo guidelines.
  - Hostinger (`https://hostinger.com`) — hPanel DNS Zone Editor `TXT` record setup for Google Search Console.
  - Next.js (`https://nextjs.org`) & Dave Gray (`https://davegray.codes`) — App Router `metadata.verification.google` `<meta>` output.
  - Quattr (`https://quattr.com`), Whitestork Soft (`https://whitestorksoft.com`), Neil Patel (`https://neilpatel.com`) — Google retirement of FAQ rich results (May 2026 doc update).
  - Dalton Luka (`https://daltonluka.com`), Tiny House Digital (`https://tinyhousedigital.com`), AMfor Studio (`https://amforstudio.in`), OneDigital (`https://onedigital.co.in`), DrawMagic (`https://drawmagic.in`), BrandStory (`https://brandstory.in`) — GBP categories, photo cadence, and review link workflows for architects & interior designers.
  - Existing live brand footprint: `https://brahamandsons.com` and Justdial (`https://justdial.com`).

---

## Top 10 Findings (Digest)

1. **Zero non-brand search presence today:** The current PHP site has one URL, no meta description, no sitemap, and JS-rendered `"0"` stats, leaving local NCR hiring queries wide open to competitors like IDW Interiors, Quick Furnish, Chaukor Studio, and SprintCo.
2. **Biggest quick win is GBP + Greater Noida ownership:** Competition for *"architects / luxury interior designers in Greater Noida"* is noticeably lighter than South Delhi or Gurgaon; pairing a clean GBP profile with complete NAP/geo parity on `/studio-profile` and `/contact` can win the Local 3-Pack fast.
3. **Portfolio needs 2+ seeded projects in Retail & Commercial Buildings:** `labels.ts` exposes `/work/retail` and `/work/commercial-building`, but `seed.json` has 0 projects for both—keep them `noindex` until populated or add real case studies before launch.
4. **Fix `/studio-profile` omission in `sitemap.ts`:** `src/app/sitemap.ts` currently omits `/studio-profile`, which is the canonical landing page for brand, founder (`Dhirendra Kumar Thakur`), and NCR authority queries.
5. **High-intent commercial & F&B cost queries are underserved by pure studios:** Contractors dominate *"office interior cost per sq ft Delhi NCR"* and *"cafe interior design cost Noida"*; 12 practical Journal cost/approval guides will capture pre-project budgets and convert into site-visit enquiries.
6. **Turnkey "Design & Build" differentiates Braham & Sons:** Separating `Commercial Architecture`, `Luxury Interior Design`, `Design & Build`, and `Project Consultancy` with `Service` JSON-LD captures high-intent turnkey buyers avoiding multi-vendor friction.
7. **Indian English & Hinglish modifiers matter:** Including natural phrasing like `3BHK`, `builder floor`, `warm shell`, `naksha`, and `dukan/showroom` inside headings, project sheets, and Journal guides bridges local search habits without breaking `DESIGN.md`'s calm editorial tone.
8. **Skip `FAQPage` rich-result expectations:** Google retired expandable FAQ SERP accordions (confirmed in May 2026 docs); write clear visible Q&A sections on `/services` for users and AI readability, not rich snippets.
9. **Complete `HomeAndConstructionBusiness` JSON-LD fields:** Populate missing `address.street`, `postalCode`, `geo` coordinates, `priceRange`, `founder`, and Ghaziabad/Faridabad in `areasServed` within `seed.json`/Sanity so schema matches GBP exactly.
10. **Verify GSC via Hostinger DNS TXT + monitor legacy 301s:** Use a Domain property on `brahamandsons.com` (with `GOOGLE_SITE_VERIFICATION` env fallback in Next `metadata.verification.google`) and watch GSC weekly for `/index.php`, `/sendmail.php`, and `/images/*` crawl transitions.
