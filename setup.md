# Setup — what's left to do outside the code

The code, the Sanity Studio and the content are done. These are the accounts and settings only you (or the client)
can set up. Work top to bottom; each step says how to check it worked.

| # | Step | Who | Needed for |
|---|---|---|---|
| 1 | Local `.env.local` | you | running the site locally (already created) |
| 2 | Sanity: invite the client | you | client adding projects |
| 3 | Resend: email sending | you | enquiry form emails, newsletter |
| 4 | Hosting | you | the site being online |
| 5 | Domain and DNS | you + domain owner | brahamandsons.com pointing at the new site |
| 6 | Sanity publish webhook | you | CMS edits showing on the live site in seconds |
| 7 | GitHub Actions | you | automatic tests on every code push |
| 8 | Google Search Console | you | Google indexing, sitemap, search data |
| 9 | Google Business Profile | **client** | Maps and "near me" searches |

---

## 1. Local environment (already done)

`brahmansons-website/.env.local` exists and is git-ignored. It holds the Sanity project (`o88u8n5h`, `production`),
the site URL, and two generated secrets (`SANITY_REVALIDATE_SECRET`, `NEWSLETTER_TOKEN_SECRET`).
The email values are empty until step 3. Every variable is listed with a comment in
`brahmansons-website/.env.example`.

Check: `cd brahmansons-website && npm run dev`, open http://localhost:3000, project photos load from `cdn.sanity.io`.

Never put a Sanity token in `.env.local` or any `NEXT_PUBLIC_*` variable. The site doesn't need one: the dataset is
public and holds only what's on the website.

## 2. Sanity

Already done: project `o88u8n5h`, dataset `production` (public), schema deployed, all content imported, Studio live at
**https://brahamandsons.sanity.studio**.

To do:
1. **Ownership.** The project should belong to the business, not a personal account.
   sanity.io/manage → project → **Settings** → transfer to the business's organization if needed.
2. **Invite the client.** sanity.io/manage → project → **Members** → **Invite** → role **Editor**.
   Keep **Administrator** for yourself only.
3. **Phone.** The client opens the Studio URL in the phone browser and uses "Add to Home Screen";
   it then opens like an app. Uploading from the camera roll works from the image fields.

What the client edits:

| Studio section | Holds |
|---|---|
| Projects | name, type, city, "3D design concept" switch, summary, cover, gallery (each image needs a description), SEO tab |
| Pages and SEO | heading, intro, Google title and description for each fixed page |
| Site settings | phones, WhatsApp, email, address, Instagram, client logos, hero words, the 5 home "Our work" projects, default SEO, "Google Search Console verification" |
| Services, Testimonials, Journal posts | as named; services and posts have SEO tabs |

Re-importing from files (`npm run import:website` in `studio-brahamandsons/`) **overwrites** Studio edits. Once the
client edits in the Studio, only use `ONLY=<project-slug> npm run import:website` to add a single new project.

## 3. Resend (email)

The enquiry form emails each lead to the business; the newsletter adds confirmed subscribers.

1. Create an account at resend.com (business email).
2. **Domains** → add `brahamandsons.com` → add the DNS records Resend shows (SPF, DKIM) at the DNS provider
   (step 5) → wait until it says *Verified*.
3. **API Keys** → create a key with *Sending access* only.
4. **Audiences** → create one (e.g. "Newsletter") → copy its ID.
5. Set these in `.env.local` and in the hosting environment (step 4):

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | the key from 3 |
| `EMAIL_FROM` | e.g. `Braham & Sons <hello@brahamandsons.com>` (must be on the verified domain) |
| `LEADS_TO_EMAIL` | the inbox that receives enquiries, e.g. `info@brahamandsons.com` |
| `RESEND_AUDIENCE_ID` | the audience ID from 4 |

Check: submit the form on `/contact`; the email arrives at `LEADS_TO_EMAIL`.
Without these the form shows an error instead of silently losing leads.

## 4. Hosting

The site is a Next.js server app (server-rendered pages, the enquiry form, the webhook). **It cannot be uploaded to
`public_html` as static files.** Pick one:

- **Vercel** (simplest for Next.js). Import the GitHub repo, set *Root Directory* to `brahmansons-website`.
  The free Hobby plan is for non-commercial use only, so a business site needs the Pro plan.
- **Hostinger with Node.js app hosting.** Only on plans that include Node.js apps (check in hPanel).
  App root `brahmansons-website`, build `npm ci && npm run build`, start `npm start`, Node 22.
- **Any VPS** with Node 22: same build and start commands behind a reverse proxy with HTTPS.

On whichever host, add these environment variables (production):

```
NEXT_PUBLIC_SANITY_PROJECT_ID=o88u8n5h
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-12-01
NEXT_PUBLIC_SANITY_STUDIO_URL=https://brahamandsons.sanity.studio
NEXT_PUBLIC_SITE_URL=https://brahamandsons.com
SANITY_REVALIDATE_SECRET=<openssl rand -hex 24 — a new value, not the local one>
NEWSLETTER_TOKEN_SECRET=<openssl rand -base64 32 — a new value>
RESEND_API_KEY=… EMAIL_FROM=… LEADS_TO_EMAIL=… RESEND_AUDIENCE_ID=…   (step 3)
GOOGLE_SITE_VERIFICATION=   (optional, step 8; the Sanity field works too)
NEXT_PUBLIC_GA_ID=G-TV9KJEVQKE   (step 8; analytics is off when empty)
```

`NEWSLETTER_TOKEN_SECRET` also signs the enquiry form's anti-spam timer: without it every enquiry is rejected.

Check: the host's URL shows the home page with the floor-plan hero; `/llms.txt` and `/sitemap.xml` load.

## 5. Domain and DNS

The domain is with the client's current provider (the old PHP site is on Hostinger).

1. Keep the old site running until the new one passes step 4's check.
2. At the DNS provider, point `brahamandsons.com` and `www` at the new host using the records the host gives
   (Vercel: an `A` record and a `CNAME`; Hostinger: handled in hPanel if the domain is there).
3. Keep any existing **MX** (email) records unchanged, and add Resend's records from step 3.
4. Add the domain in the host's dashboard and let it issue the HTTPS certificate.

Old `/images/...` links already redirect to `/work` in the new site.
Check: https://brahamandsons.com shows the new site with a valid padlock; email still arrives.

## 6. Sanity publish webhook

Pages are cached. This tells the site to refresh the right pages the moment something is published.

sanity.io/manage → project `o88u8n5h` → **API** → **Webhooks** → **Create webhook**:

| Field | Value |
|---|---|
| URL | `https://brahamandsons.com/api/revalidate` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type in ["siteSettings", "pageSettings", "project", "service", "testimonial", "post"]` |
| Projection | `{_type, "slug": slug.current, route}` |
| HTTP method | POST |
| Secret | the same value as the host's `SANITY_REVALIDATE_SECRET` |
| Drafts | off (published changes only) |

Check: change a project's summary in the Studio, publish, reload its page twice — the new text shows.
The webhook's *Attempts* log should show `200`.

## 7. GitHub Actions (tests)

`.github/workflows/ci.yml` runs on every code push, to any branch. Nothing to configure: it uses only public Sanity values and makes a throwaway
webhook secret per run.

| Job | Checks |
|---|---|
| Website | lint, type check, all unit tests, production build from local seed content |
| Sanity Studio builds | the Studio and its schema compile |
| Sanity to website | the live dataset has what the site needs (settings, 4 hero words, ≤ 5 valid home picks, every project with a known type, described images, SEO title and description; every fixed page has settings), then starts the built site and checks every page, every project title and search title, the sitemap, `llms.txt` links, and that the webhook accepts signed publishes and rejects forged ones |

It runs only on code pushes, so content problems from Studio edits (e.g. a project published without SEO)
show up on the next push, or locally with the commands below.
To get emails on failure: GitHub → your profile → **Settings** → **Notifications** → *Actions*.

Run the same checks locally from `brahmansons-website/`:

```
SANITY_INTEGRATION=1 npx jest src/lib/sanity/sanity.integration.test.ts   # needs .env.local loaded
npm run build && npm start &                                              # then:
node scripts/smoke-sanity.mjs http://localhost:3000
```

## 8. Google Search Console

1. search.google.com/search-console → **Add property** → *URL prefix* `https://brahamandsons.com`.
2. Choose *HTML tag*, copy only the `content="…"` value, paste it in Studio → **Site settings** → "Google Search Console verification"
   (or the host's `GOOGLE_SITE_VERIFICATION`). Publish, then click **Verify**.
3. **Sitemaps** → submit `https://brahamandsons.com/sitemap.xml`.
4. **URL inspection** → request indexing for the home page and the top 5 projects.
5. Optional: the same in Bing Webmaster Tools (import from Search Console). Bing feeds ChatGPT and Copilot search.

**Search keywords** (which queries show the site, impressions, clicks, position) live in Search Console →
**Performance** → *Search results*. Data starts a few days after verification.

### Google Analytics 4

The site loads GA4 property **`G-TV9KJEVQKE`** directly (`NEXT_PUBLIC_GA_ID`, read at build time; no Tag Manager)
and sends two events: `generate_lead` (enquiry sent; `project_type`, `source_path`) and `sign_up` (newsletter).
Page views, scrolls and outbound clicks (WhatsApp, Instagram) come from GA's enhanced measurement.

1. GA → **Admin** → **Data streams** → the web stream → keep **Enhanced measurement** on.
2. GA → **Admin** → **Data retention** → 14 months.
3. GA → **Admin** → **Events**: once they have fired, mark `generate_lead` and `sign_up` as **key events**.
4. GA → **Admin** → **Product links** → **Search Console links** → link the property.
   Then **Reports** → *Search Console* shows search queries next to visits and leads.

Check: open the live site, then GA → **Reports** → *Realtime* shows the visit; send a test enquiry and
`generate_lead` appears there.

Per-page titles, descriptions and keywords are in the SEO doc and already in Sanity.

## 9. Google Business Profile (client)

The client agreed to create it ("ha bna de"); it must be made from the business's own Google account because Google
sends a verification code to the business phone or address.

1. business.google.com → add *Braham & Sons*, category **Interior designer** (add *Architect*, *General contractor*).
2. Address: the Greater Noida studio; service areas: Delhi, Noida, Greater Noida, Gurgaon.
3. Phones 8920372862 and 8076958212, website https://brahamandsons.com, hours, Instagram.
4. Add 10+ real site photos (not the 3D concepts) and the services list.
5. After verification, add the developer as a *Manager* so the listing can be kept in sync.
6. Ask happy clients for reviews with the profile's review link. Reviews are what Maps and AI answers rank on;
   real reviews can also go back on the website's testimonials once there are some.

---

## Final checklist

- [ ] Client invited to Sanity as Editor
- [ ] Resend domain verified, 4 email variables set
- [ ] Site deployed on a Node-capable host with all variables
- [ ] Domain points at the new host, HTTPS works, email still works
- [ ] Webhook created; a test publish shows on the live site
- [ ] GitHub Actions green
- [ ] Search Console verified, sitemap submitted
- [ ] GA4 receiving data, key events marked, Search Console linked
- [ ] Google Business Profile created and verified (client)
