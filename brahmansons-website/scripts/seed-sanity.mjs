/**
 * Loads the original brahamandsons.com content (src/content/seed.json + public/media) into Sanity.
 * Idempotent: fixed document IDs + createOrReplace, and Sanity de-duplicates identical image uploads.
 *
 *   SANITY_WRITE_TOKEN=... npm run sanity:seed      (reads NEXT_PUBLIC_SANITY_* from .env.local)
 *
 * Create the token at sanity.io/manage → project → API → Tokens (Editor). Never commit it.
 */
import { readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createClient } from "next-sanity";

import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production", SANITY_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN (in .env.local or the environment).");
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: "2026-12-01", useCdn: false });
const seed = JSON.parse(await readFile(new URL("../src/content/seed.json", import.meta.url), "utf8"));

const assets = new Map();
async function image(pic) {
  if (!pic?.url) return undefined;
  if (!assets.has(pic.url)) {
    const path = new URL(`../public${pic.url}`, import.meta.url);
    const asset = await client.assets.upload("image", createReadStream(path), { filename: pic.url.split("/").pop() });
    assets.set(pic.url, asset._id);
    console.log("uploaded", pic.url);
  }
  return { _type: "image", asset: { _type: "reference", _ref: assets.get(pic.url) }, alt: pic.alt, ...(pic.caption ? { caption: pic.caption } : {}) };
}
const slug = (current) => ({ _type: "slug", current });
const key = (i) => `k${i}`;
const seo = async (value) => value ? { ...value, ...(value.ogImage ? { ogImage: await image(value.ogImage) } : {}) } : undefined;

const s = seed.siteSettings;
const docs = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    name: s.name,
    tagline: s.tagline,
    intro: s.intro,
    phone: s.phone,
    phoneAlt: s.phoneAlt,
    whatsapp: s.whatsapp,
    email: s.email,
    titleTemplate: s.titleTemplate,
    googleSiteVerification: s.googleSiteVerification,
    address: s.address,
    areasServed: s.areasServed,
    stats: s.stats.map((x, i) => ({ _key: key(i), ...x })),
    founder: { ...s.founder, photo: await image(s.founder.photo) },
    clients: await Promise.all(s.clients.map(async (c, i) => ({ _key: key(i), name: c.name, logo: await image(c.logo) }))),
    defaultSeo: await seo(s.defaultSeo),
    heroHeadline: s.heroHeadline,
    heroLead: s.heroLead,
    heroWords: s.heroWords,
    heroProject: s.heroProject,
    ctaLabel: s.ctaLabel,
    ctaLabelShort: s.ctaLabelShort,
    whatsappMessage: s.whatsappMessage,
    serviceRegion: s.serviceRegion,
    story: s.story.map((x, i) => ({ _key: key(i), ...x })),
    process: s.process.map((x, i) => ({ _key: key(i), ...x })),
    values: s.values.map((x, i) => ({ _key: key(i), ...x })),
    sectionTitles: s.sectionTitles,
  },
  ...(await Promise.all(seed.pages.map(async (page) => ({ ...page, _type: "pageSettings", seo: await seo(page.seo) })))),
  ...(await Promise.all(
    seed.projects.map(async ({ _id, slug: sl, cover, gallery, seo: projectSeo, ...p }) => ({
      ...p,
      _id,
      _type: "project",
      ...(projectSeo ? { seo: await seo(projectSeo) } : {}),
      slug: slug(sl),
      cover: await image(cover),
      ...(gallery ? { gallery: await Promise.all(gallery.map(async (photo, i) => ({ ...await image(photo), _key: key(i) }))) } : {}),
    })),
  )),
  ...await Promise.all(seed.services.map(async ({ slug: sl, seo: serviceSeo, ...x }) => ({ ...x, ...(serviceSeo ? { seo: await seo(serviceSeo) } : {}), _type: "service", slug: slug(sl) }))),
  // These quotes are already public on the live site; the client confirmed them by publishing them there.
  ...seed.testimonials.map((t) => ({ ...t, _type: "testimonial", permissionConfirmed: true })),
  ...await Promise.all(seed.posts.map(async ({ slug: sl, seo: postSeo, cover, ...post }) => ({ ...post, ...(postSeo ? { seo: await seo(postSeo) } : {}), _type: "post", slug: slug(sl), cover: await image(cover) }))),
];

const tx = client.transaction();
for (const doc of docs) tx.createOrReplace(doc);
await tx.commit();
console.log(`Imported ${docs.length} documents into ${projectId}/${dataset}.`);
