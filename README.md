# Braham & Sons — website

Website for **Braham & Sons** (commercial architecture and luxury interiors, Greater Noida / Delhi NCR).
Live at **https://brahamandsons.com**. The client edits content in the Sanity Studio; the site updates within seconds.

| | |
|---|---|
| Website | https://brahamandsons.com (Next.js on Hostinger) |
| Content editor (Studio) | https://brahamandsons.sanity.studio (Sanity project `o88u8n5h`, dataset `production`) |
| Code | https://github.com/ashupal86/BrahamAndSons (`main` = what is live) |
| Old PHP site | branch `old-website` (`public_html.zip`, archived 2026-12-26) |

## How it fits together

```
Client edits in Sanity Studio ──publish──▶ Sanity (content + image CDN)
                                              │ webhook (signed)
                                              ▼
Visitor ──▶ Hostinger CDN ──▶ Next.js app on Hostinger ──▶ /api/revalidate refreshes cached pages
                                   │
                                   └── forms ──▶ Resend (enquiry email to info@, newsletter contacts)
```

- **Pages** are prerendered and cached (`cacheComponents`, `"use cache"` + `cacheTag`). A Sanity publish calls
  `/api/revalidate`, which refreshes only the affected pages (tested: change visible in ~7 s).
- **Images** come from Sanity's CDN (resized, AVIF/WebP, blur placeholder, lazy below the fold).
  Previews use quality 60; an opened project uses quality 90.
- **Hostinger CDN** caches scripts, styles, fonts and images; pages pass through (`DYNAMIC`), so edits are never stale.
- **Enquiry form** → server action → email to `LEADS_TO_EMAIL` via Resend (spam checks: signed start time, rate limit).
- **Newsletter** → confirmation email (double opt-in) → `/newsletter/confirm` adds the contact in Resend.
- No analytics scripts (Google Analytics was removed for speed). Search data comes from Google Search Console.

## Repository layout

```
README.md                 this file (handover)
setup.md                  one-time setup of every external service (Sanity, Resend, Hostinger, DNS, Google…)
AGENTS.md / CLAUDE.md     rules for AI coding agents working in this repo
DESIGN.md                 design system: palette, type, layout, motion
docs/                     audits, design specs, SEO research
scripts/deploy-hostinger.sh   deploy the committed website to Hostinger
brahmansons-website/      the Next.js app (all npm commands run here)
  src/app/(site)/         pages: home, work, work/[typology], work/project/[slug], services, studio-profile,
                          journal, contact, privacy, newsletter/confirm
  src/app/api/revalidate  Sanity webhook endpoint
  src/app/actions/        enquiry + newsletter server actions
  src/components/         UI (site/ = page sections, ui/ = shadcn primitives)
  src/lib/sanity/         client, GROQ queries, cached fetchers, image loader, revalidation tags
  src/content/seed.json   fallback content used when no Sanity env vars are set
studio-brahamandsons/     Sanity Studio (schema in schemaTypes/)
```

## Run it locally

Requirements: Node 22, npm.

```bash
cd brahmansons-website
cp .env.example .env.local     # fill in values (see Environment variables); without Sanity vars it uses seed.json
npm ci
npm run dev                    # http://localhost:3000
```

Studio: `cd studio-brahamandsons && npm ci && npm run dev` (http://localhost:3333). Deploy schema changes with `npm run deploy`.

**Done gate before every commit/deploy** (CI runs the same on GitHub):

```bash
cd brahmansons-website && npm run lint && npm test && npm run build
```

## Deploy

The site runs as a Node.js app on the Hostinger plan (account `u442838236`). There is no GitHub link; deploy from a
machine with the [Hostinger CLI](https://github.com/hostinger/api-cli) signed in (`hostinger auth login`):

```bash
git checkout main && git pull
./scripts/deploy-hostinger.sh      # uploads HEAD:brahmansons-website, builds on Hostinger (Node 22), checks the site
```

It deploys the **committed** code only. If a build fails the script prints Hostinger's build log.
Optional later: connect GitHub in hPanel (Websites → brahamandsons.com → Node.js) for deploy-on-push.

Hostinger-specific settings in `next.config.ts` (keep them):
- `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` — Hostinger's build sandbox blocks the local
  sockets Turbopack's default child processes use.
- `typescript.tsconfigPath: "tsconfig.build.json"` — Hostinger rewrites `next.config.ts` during the build; the
  production type check therefore skips test files (one test imports the config).

## Environment variables

Set in `brahmansons-website/.env.local` for local work and on Hostinger (hPanel → Websites → brahamandsons.com →
Node.js → Environment variables, or `hostinger hosting nodejs replace-environment-variables` — it **replaces the
whole list**, so always send every variable). `NEXT_PUBLIC_*` values are read at build time: redeploy after changing them.

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `o88u8n5h` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2026-12-01` |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | `https://brahamandsons.sanity.studio` |
| `NEXT_PUBLIC_SITE_URL` | `https://brahamandsons.com` (canonical URLs, sitemap, emails) |
| `SANITY_REVALIDATE_SECRET` | shared secret with the Sanity webhook (secret) |
| `NEWSLETTER_TOKEN_SECRET` | signs newsletter confirmation links (secret) |
| `RESEND_API_KEY` | Resend key; must be **full access** (the newsletter creates contacts) (secret) |
| `RESEND_AUDIENCE_ID` | Resend audience/segment for newsletter contacts |
| `LEADS_TO_EMAIL` | where enquiries go: the Resend inbox for info@ (`a4a23d22@uulunoixau.resend.app`); mail to `info@` itself goes to Hostinger Email (MX) |
| `EMAIL_FROM` | `Braham & Sons <hello@brahamandsons.com>` (domain verified in Resend) |
| `GOOGLE_SITE_VERIFICATION` | optional; Search Console HTML-tag value (the Sanity field works too) |

Secrets are never committed. Keep a copy of each in the business's password manager.

## Accounts and services

| Service | Used for | Notes |
|---|---|---|
| Hostinger (hosting) | Node.js app, CDN, weekly backups | plan `hostinger_starter_v3`, account `u442838236` |
| Hostinger (domain) | `brahamandsons.com` registration + DNS, Hostinger Email (MX) | in the **client's** Hostinger account; expires 2027-03-19 |
| Sanity | content, images, Studio, publish webhook | project `o88u8n5h`; webhook "Website revalidate" → `/api/revalidate` |
| Resend | enquiry emails, newsletter | domain `brahamandsons.com` verified (DKIM `resend._domainkey`, `send`/`rsend` records) |
| GitHub | code, CI (`.github/workflows/ci.yml`) | |
| Google Search Console / Business Profile | search visibility | see `setup.md` steps 8–9 |

DNS records that must stay: MX `mx1/mx2.hostinger.com`, SPF `include:_spf.mail.hostinger.com`, DKIM
`hostingermail-a/b/c`, DMARC `_dmarc`, and Resend's `resend._domainkey`, `send`, `rsend`. Hostinger's CDN manages the A records.

## Editing content (for the client)

Open https://brahamandsons.sanity.studio, sign in, edit, press **Publish**. The website shows the change in a few
seconds. Projects need a cover image with alt text; photos are resized automatically, so upload originals.

## Status at handover (2026-12-27)

Working and tested on the live site: all pages, redirects from old URLs, enquiry form (delivered to `info@`),
Sanity publish → website (~7 s), Hostinger CDN, sitemap/robots/llms.txt.

Lighthouse (live): accessibility, best practices, SEO and agent readiness 100 on every page; performance 94–99 on
desktop and lower on mobile (React hydration and the home page's scroll animation on a throttled phone).

Open items:
- **Newsletter confirmation** needs a full-access Resend key in `RESEND_API_KEY` (the current key is send-only, so
  confirming fails with "This link has expired"). Create it in Resend → API Keys → Full access, set it locally and on
  Hostinger with the full variable list, redeploy, then delete the old send-only key.
- **Mailbox** `info@brahamandsons.com` (and `hello@` for replies) must exist in the client's Hostinger Email.
- **`/journal`** is `noindex` until the first post is published (intentional: an empty page should not be indexed).
- **Search Console** verification + sitemap submission, and the **Google Business Profile** (`setup.md` 8–9).
