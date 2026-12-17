# Spec: site foundation (CMS, data, SEO, leads, newsletter)

Status: ready to build (2026-12-18). Owner: Claude (spec and review); builder: Codex.
Scope: everything that does **not** depend on the visual design. Pages render **plain semantic HTML with no styling decisions** (no colours, fonts or layout classes beyond what's needed to be usable). The chosen design direction is applied later on top of these components.

Read `AGENTS.md` first. Work in `brahmansons-website/`. The Done gate is `npm run lint && npm test && npm run build`.

## 1. Dependencies (exact majors)
`sanity@^7.1`, `next-sanity@^13.5`, `@sanity/image-url@^2.2`, `@sanity/vision@^7.1`, `@portabletext/react@^8`, `resend@^6.48`, `zod@^4`. No other new dependencies without a stated reason.

## 2. Environment (`.env.example`, all documented)
```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-12-01
SANITY_REVALIDATE_SECRET=        # webhook signature secret
NEXT_PUBLIC_SITE_URL=https://brahamandsons.com
RESEND_API_KEY=
LEADS_TO_EMAIL=                  # where enquiries go (the firm's inbox)
EMAIL_FROM=                      # verified sender, e.g. "Braham & Sons <hello@brahamandsons.com>"
NEWSLETTER_TOKEN_SECRET=         # HMAC secret for double opt-in links
```
**The build must pass with these unset**, because the Sanity project doesn't exist yet:
- `src/lib/sanity/env.ts` exports `isSanityConfigured`.
- When it's false, every fetcher returns an empty result (`[]` or `null`) and logs one warning, and `/studio` shows a short "Sanity is not configured" message.
- Do not throw at import time.

## 3. Sanity content model (`src/sanity/schemaTypes/`)
The Studio is embedded at `/studio` (`src/app/studio/[[...tool]]/page.tsx` with `NextStudio`), with the structure tool and Vision.
`siteSettings` is a singleton (single fixed document ID, no "create" or "delete" in the structure).

| Type | Fields (required unless marked optional) |
|---|---|
| `siteSettings` (singleton) | `name`; `tagline` (optional); `phone`; `whatsapp` (E.164); `email`; `address` {street, locality, city, region, postalCode, country="IN"}; `geo` {lat, lng} (optional); `foundedYear` (optional); `stats[]` {value: number, unit: string, label}; `areasServed[]` (strings); `socials[]` {platform, url} (optional); `defaultSeo` {title, description, ogImage} |
| `project` | `title`; `slug` (from title); `typology` (enum: `home`, `office`, `hospitality`, `retail`, `commercial-building`); `city`; `areaSqft` (number, optional); `year` (number); `scope` (enum: `design`, `design-build`, `consultancy`); `client` (optional string); `summary` (≤ 200 chars); `body` (portable text, optional); `cover` (image, hotspot, **`alt` required**); `gallery[]` (images, hotspot, **`alt` required**, optional `caption`); `featured` (bool); `order` (number, optional); `seo` {title, description} (optional) |
| `service` | `title`; `slug`; `summary`; `body` (portable text); `order` |
| `testimonial` | `quote`; `name`; `role` (optional); `company` (optional); `project` (reference, optional); `permissionConfirmed` (bool, **validation: must be true to publish**) |
| `post` (journal, for SEO) | `title`; `slug`; `excerpt` (≤ 200); `cover` (image, alt required); `body` (portable text with images that require alt); `publishedAt`; `relatedProjects[]` (references, optional); `seo` (optional) |

- The Studio is written for a non-technical client: field descriptions in plain English, sensible previews (cover image + city + year), and default ordering by `order` then `year desc`.
- There is **no lead or contact document type**. The dataset will be public-read, so personal data must not be stored in it.

## 4. Data layer (`src/lib/sanity/`)
- `client.ts`: `createClient` from next-sanity with `useCdn: true` and the API version from env.
- `queries.ts`: GROQ via `defineQuery` for siteSettings, featuredProjects, projectsByTypology(typology?), projectBySlug, allProjectSlugs, services, testimonials (only `permissionConfirmed == true`), posts, postBySlug, allPostSlugs.
- `fetch.ts`: thin typed fetchers.
  - Each uses `"use cache"` + `cacheTag(...)` + `cacheLife("max")`, since `cacheComponents` is on in `next.config.ts`.
  - Tags: `settings`, `project`, `project:<slug>`, `service`, `testimonial`, `post`, `post:<slug>`.
- `image.ts`: `urlFor()` and a `sanityLoader` for `next/image` (with `auto=format`, `fit=max`, `w`, `q`).
  - Expose `lqip` from the asset metadata in queries so `next/image` can use `placeholder="blur"`.
- Types: hand-written TS types next to the queries (no typegen step needed yet).

## 5. Revalidation
`src/app/api/revalidate/route.ts`:
- Use `parseBody` from `next-sanity/webhook` with `SANITY_REVALIDATE_SECRET`.
- Reject an invalid signature with 401 and a missing secret with 500.
- Call `revalidateTag` for the document's type tag and its `<type>:<slug>` tag.
- Unit-test the tag mapping as a pure function.

## 6. Routes (plain semantic markup, Server Components)
| Route | Content |
|---|---|
| `/` | Hero text, stats, featured projects, services, testimonials, contact form, newsletter form |
| `/work` and `/work/[typology]` | Project list with typology filter as **links** (crawlable), `aria-current` on the active one; `generateStaticParams` for typologies |
| `/work/project/[slug]` | Project page: title block (`<dl>`: location, typology, area, year, scope), cover, gallery, body, related projects; `generateStaticParams` |
| `/services` | Services list |
| `/journal` and `/journal/[slug]` | Posts |
| `/contact` | Contact form + address, phone, WhatsApp link, map link |
| `/newsletter/confirm` | Double opt-in confirmation result |
| `/privacy` | Privacy notice placeholder page covering the enquiry form and newsletter (DPDP Act 2023: purpose, retention, withdrawal by unsubscribing or emailing) |

- `next/image` everywhere, with the Sanity loader, explicit `sizes`, and `placeholder="blur"` from the LQIP.
- Only the first image on a page gets `preload`; the rest are lazy.
- Format numbers with `Intl.NumberFormat('en-IN')`.

## 7. SEO
- **Metadata:**
  - Root `metadata` has `metadataBase` from `NEXT_PUBLIC_SITE_URL`, a title template `%s | Braham & Sons`, and defaults from siteSettings.
  - Every route has `generateMetadata` with a canonical URL and Open Graph image (the project or post cover, else the default).
- `src/app/sitemap.ts`: static routes + all projects + typologies + posts, with `lastModified` from `_updatedAt`.
- `src/app/robots.ts`: allow all, disallow `/studio` and `/api`, plus the sitemap URL.
- **JSON-LD** (`src/lib/seo/jsonld.ts`, pure builders, unit-tested), rendered with a `<script type="application/ld+json">` component that escapes `<`:
  - Sitewide: `HomeAndConstructionBusiness` built from siteSettings (name, url, telephone, email, address, geo, areaServed, sameAs).
  - Project pages: `CreativeWork` with `BreadcrumbList`.
  - Journal posts: `Article` with `BreadcrumbList`.
  - No `AggregateRating` or `Review` markup: self-hosted reviews aren't eligible for rich results, and it risks a penalty.
- **Redirects** in `next.config.ts` (old PHP URLs):
  - `/index.php` → `/`
  - `/sendmail.php` → `/contact`
  - `/images/:path*` → `/work`
  - All permanent.

## 8. Enquiry form (lead capture)
- **Action:** a Server Action in `src/app/actions/enquiry.ts`.
- **Validation:** a zod schema, shared with the client for inline errors.
  - Fields: `name` (2–80), `phone` (Indian mobile: 10 digits, optional `+91`), `email` (optional), `projectType` (enum matching typology + `other`), `city`, `budget` (enum of the current site's 5 ranges), `message` (≤ 2000).
  - `newsletterOptIn` checkbox, unchecked by default.
- **Spam:** a honeypot field and a minimum time-to-submit of 3 s (signed timestamp), plus a best-effort in-memory rate limit per IP (5 per 10 min). Document that the rate limit needs a shared store once there's more than one instance.
- **On success:**
  - Send one email to `LEADS_TO_EMAIL` via Resend, with all fields, and a `reply-to` set to the enquirer's email if given.
  - If `newsletterOptIn` is checked and an email was given, start the newsletter double opt-in (section 9).
  - Return `{ ok: true }`. Nothing is stored.
- **On failure:** return field errors, or a plain message: "We couldn't send your enquiry. Call or WhatsApp us on <phone>." Never expose provider errors.
- **Form UI** (a client component, progressively enhanced with `useActionState`):
  - Every control has a `<label>`; errors are linked with `aria-describedby`.
  - Success says "Enquiry sent. We'll call you within one working day."
  - A WhatsApp link sits next to the submit button, with the message prefilled.
- **Tests:** schema tests (valid and invalid cases), and the action with Resend mocked (success, honeypot, too-fast, provider failure).

## 9. Newsletter (double opt-in, Resend Contacts)
- **Signup:** a `subscribe(email, consent)` Server Action.
  - Consent is a required checkbox: "Send me new projects and design notes, about once a month. I can unsubscribe any time."
  - It sends a confirmation email containing a link to `/newsletter/confirm?token=…`.
  - The token is an HMAC-SHA256 over `{email, exp}`, base64url-encoded, expiring after 48 h and signed with `NEWSLETTER_TOKEN_SECRET`.
  - It uses `crypto.timingSafeEqual` for comparison.
- **The confirm page:**
  - Verifies the token, then creates the contact in Resend (`unsubscribed: false`).
  - Shows "You're subscribed." Expired or invalid tokens show "This link has expired. Subscribe again to get a new one."
- **Privacy:** the same response for already-subscribed and new emails (no account enumeration).
- **Sending:** broadcasts are sent from the Resend dashboard by the client. No sending UI is needed in this phase.
- **Tests:** token sign/verify (valid, tampered, expired) and the action with Resend mocked.

## 10. Accessibility and quality floor
Labelled controls, heading order h1→h2→h3, visible focus (browser default is fine for now), `lang="en-IN"` on `<html>`, a skip link, and `alt` on every image (from the CMS).

## Out of scope for this phase
Visual design, motion, 3D, analytics, location landing pages, any admin UI beyond Sanity Studio.

## Acceptance
- The Done gate passes with **no env vars set**.
- `npm run build` lists the routes above.
- Tests cover: JSON-LD builders, revalidate tag mapping, enquiry schema and action, and newsletter token and action.
- No secrets are committed, and `.env.example` is complete.
- Commits are small conventional commits on branch `feat/foundation`, author from the repo config.
