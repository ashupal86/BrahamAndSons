# Sanity setup

How to connect the website to Sanity, the CMS where the client edits projects, photos and SEO.
Until this is done, the site reads its content from `brahmansons-website/src/content/seed.json`.

All commands run in `brahmansons-website/`.

## 1. Create the Sanity project (once)

1. Sign in at https://www.sanity.io/manage. Use the business's own account, not a personal one, so the client owns it.
2. **Create project** → name it `Braham & Sons` → create the dataset `production` with **Public** visibility (the
   website reads it without a token; nothing private is stored in it).
3. Copy the **Project ID** from the project page.

## 2. Add the keys to `.env.local`

Copy `.env.example` to `.env.local` if you haven't, then fill in:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=<project id>
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-12-01
SANITY_WRITE_TOKEN=<editor token, step 3>
SANITY_REVALIDATE_SECRET=<random string, step 5>
```

`.env.local` is git-ignored. Never commit these values or paste them anywhere public.

## 3. Create a write token (for the one-time import)

sanity.io/manage → project → **API** → **Tokens** → **Add API token** → name `seed`, permission **Editor**.
Put it in `SANITY_WRITE_TOKEN`. The website itself does not need it; only the import script does.
Delete the token after the import if no one will run it again.

## 4. Allow the site to open the Studio (CORS)

sanity.io/manage → project → **API** → **CORS origins** → add, each with **Allow credentials** ticked:

- `http://localhost:3000`
- `https://brahamandsons.com`
- any preview URL you use (for example the Vercel preview domain)

## 5. Import the current content

```
npm run sanity:seed
```

This uploads everything in `seed.json` and `public/media/` (projects, photos, services, testimonials, page SEO,
site settings). It is safe to run again: documents have fixed IDs and are replaced, and identical images are not
uploaded twice.

New projects added with `npm run import:projects` go into `seed.json` first, so run `sanity:seed` again after
importing them.

## 6. Open the Studio

```
npm run dev
```

Go to http://localhost:3000/studio and sign in. On the live site it is https://brahamandsons.com/studio.

What the client edits there:

| Section | What it holds |
|---|---|
| Site settings | Phone, WhatsApp, email, address, hero text, stats, client logos, default SEO, title pattern, Google Search Console code |
| Pages | Title, intro and SEO for each fixed page (Home, Work, Services, Studio, Journal, Contact, Privacy) |
| Projects | Name, type, city, scope, story, cover, gallery, brochure PDF, "Show on homepage", SEO |
| Services, Journal posts, Testimonials | As named; services and posts have their own SEO fields |

Every image needs a description (alt text); the Studio won't publish without one.

## 7. Invite the client

sanity.io/manage → project → **Members** → **Invite** → role **Editor** for whoever will add projects.
Keep **Administrator** for yourself.

## 8. Make edits show up on the live site (webhook)

Without this, changes appear only after the cache expires or the site is redeployed.

1. Generate a secret: `openssl rand -base64 32`, put it in `SANITY_REVALIDATE_SECRET` locally and in the hosting
   provider's environment variables.
2. sanity.io/manage → project → **API** → **Webhooks** → **Create webhook**:
   - URL: `https://brahamandsons.com/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Projection: `{_type, "slug": slug.current}`
   - HTTP method: POST
   - Secret: the same value as `SANITY_REVALIDATE_SECRET`
3. Publish a small change in the Studio and check that it appears on the site within a few seconds.

## 9. Hosting

Add every variable from `.env.local` to the hosting provider's environment settings (production and preview),
then redeploy. Check `.env.example` for the full list; the email and newsletter variables are separate from Sanity
but the enquiry form needs `NEWSLETTER_TOKEN_SECRET` to work.

## Checklist

- [ ] Project created under the business's account, dataset `production` (public)
- [ ] `.env.local` filled in
- [ ] CORS origins added (localhost, live domain, previews)
- [ ] `npm run sanity:seed` ran without errors
- [ ] Studio opens at `/studio` and shows the projects
- [ ] Client invited as Editor
- [ ] Webhook created and tested
- [ ] Variables added to hosting and redeployed
- [ ] Seed token deleted (if no longer needed)
