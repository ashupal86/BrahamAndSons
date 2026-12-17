# Current site audit — brahamandsons.com

Audited 2026-12-18. Lighthouse 13 (local headless Chrome, default throttling). Full reports: [`lighthouse/mobile.html`](lighthouse/mobile.html), [`lighthouse/desktop.html`](lighthouse/desktop.html) — open in a browser.

## Stack today

Single PHP page (`index.php` → PHP 8.3, LiteSpeed, Hostinger). Contact form posts to `sendmail.php`.
Runtime dependencies from 5 CDNs: jQuery 3.6, Bootstrap 5.3 (CSS+JS), Font Awesome 6 (CSS + 124 KB font), AOS, Fancybox, SweetAlert2, Google Fonts (Poppins ×4 weights, Great Vibes).
Portfolio is hard-coded HTML: 6 photos, 3 filter tabs. The client cannot change it without editing code.

## Scores

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | **66** | **56** | 100 | 82 |
| Desktop | 77 | 64 | 100 | 82 |

| Metric (mobile) | Value | Target |
|---|---|---|
| Largest Contentful Paint | **14.7 s** | < 2.5 s |
| First Contentful Paint | 2.5 s | < 1.8 s |
| Speed Index | 4.4 s | < 3.4 s |
| Total Blocking Time | 210 ms | < 200 ms |
| Time to Interactive | 14.7 s | — |
| CLS | 0.025 | < 0.1 ✓ |
| Page weight | **10.6 MB** (desktop: **19.5 MB**) | < 1 MB initial |

## Where the weight comes from

| Asset | Size | Problem |
|---|---|---|
| `video.mp4` (hero background, autoplay loop) | **7.8 MB** | Autoplays on every device incl. mobile data; it is the LCP blocker |
| Unsplash hero image (hot-linked, no size params) | **2.1 MB** | Full-resolution original, not even the firm's own work |
| 6 portfolio JPEGs (`images/*/`) | **9.2 MB** total (1.6–2.4 MB each) | Uncompressed camera exports, no responsive sizes, no WebP/AVIF |
| Client logos (PNG) | 154 KB | Should be SVG or tiny WebP |
| Font Awesome webfont + CSS | ~190 KB | Used for a handful of icons |
| jQuery + Bootstrap + AOS + Fancybox + SweetAlert | ~150 KB JS | Render-blocking; ~44 KB unused JS, ~36 KB unused CSS |

Caching: static assets served with short cache lifetimes — Lighthouse estimates 7.8 MB saved on repeat visits with proper `Cache-Control`.

## Weak points

### Performance
1. 7.8 MB autoplay hero video → LCP 14.7 s on mobile.
2. Unoptimised multi-megabyte photos; no responsive `srcset`, no modern formats (est. 2.1 MB savings on first view alone).
3. Images lack `width`/`height`.
4. Render-blocking CSS/JS from external CDNs (~330 ms); 3.7 s main-thread work on mobile.
5. Fonts without optimal `font-display`; decorative script font (Great Vibes) loaded for one word.

### SEO
1. No `<meta name="description">`, no Open Graph/Twitter tags, no canonical.
2. `robots.txt` and `sitemap.xml` return 404. Favicon (`images/favicon.png`) returns 404.
3. No structured data (no LocalBusiness, address, phone, area served).
4. Single URL — no per-project or per-service pages, so nothing to rank for "office interior designer Noida", "restaurant interior Gurgaon" etc.
5. Two `<h1>` elements; stat counters render **"0"** in HTML (values filled by JS), so crawlers and no-JS users see "0 Projects Delivered".
6. Thin, generic copy; portfolio items have no text beyond a caption.

### Accessibility
Failing audits: images without `alt` (client logos), icon buttons/links without accessible names (WhatsApp, socials), `<select>` without labels (contact form), insufficient colour contrast (gold `#f4b400` on white/light), heading order skipped, small touch targets, malformed accessibility tree.

### Content & trust
1. Contradictory stats on the same screen: "15+ Cities Served / 120+ Projects" and animated counters (120 / 134,000 sq ft / 15 / 98 %).
2. Hero image is stock (Unsplash), not the firm's own work.
3. Testimonials and logos attributed to DLF, Tata and Bikanerwala — confirm the client has permission to use these names and logos before carrying them over.
4. Only 6 portfolio images; no project stories (brief, scope, area, location, year, outcome).
5. Contact: email + WhatsApp only; no phone number or full address (hurts local SEO and Google Business Profile consistency).

## What the migration must fix (acceptance targets)

- Mobile Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO 100, Best practices ≥ 95.
- Initial page weight < 1 MB; LCP < 2.5 s on mobile.
- All photos served via an image CDN: AVIF/WebP, responsive `sizes`, blur placeholder, lazy below the fold. Client uploads full-size originals; the pipeline resizes.
- Hero: one optimised still (or ≤ 1.5 MB poster-first video, desktop only).
- Zero third-party runtime CDNs; fonts self-hosted via `next/font`; icons via `lucide-react`.
- Per-project pages with metadata + JSON-LD, sitemap, robots, canonical URLs, favicon set.
- Counters/stats rendered server-side as real numbers, sourced from the CMS.
- Contact form: labelled fields, server-side validation, spam protection, email delivery.
