/**
 * Imports the website content (brahmansons-website/src/content/seed.json + public/media) into Sanity.
 * Idempotent: fixed document IDs + createOrReplace; identical images are uploaded once.
 *
 *   npm run import:website                         (everything; overwrites Studio edits to these documents)
 *   ONLY=slug-a,slug-b npm run import:website      (only those projects; leaves everything else alone)
 */
import { readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2026-12-01" });
const seed = JSON.parse(await readFile(new URL("../../brahmansons-website/src/content/seed.json", import.meta.url), "utf8"));

const assets = new Map();
let uploads = Promise.resolve();
async function upload(url, attempt = 1) {
  try {
    const path = new URL(`../../brahmansons-website/public${url}`, import.meta.url);
    const asset = await client.assets.upload("image", createReadStream(path), { filename: url.split("/").pop() });
    console.log("uploaded", url);
    return asset._id;
  } catch (error) {
    if (attempt >= 5 || error?.statusCode !== 429) throw error;
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    return upload(url, attempt + 1);
  }
}
async function image(pic) {
  if (!pic?.url) return undefined;
  // One upload at a time (Sanity rate-limits parallel uploads); the same file is uploaded once.
  if (!assets.has(pic.url)) assets.set(pic.url, uploads = uploads.then(() => upload(pic.url)));
  return { _type: "image", asset: { _type: "reference", _ref: await assets.get(pic.url) }, alt: pic.alt, ...(pic.caption ? { caption: pic.caption } : {}) };
}
const slug = (current) => ({ _type: "slug", current });
const key = (i) => `k${i}`;
const seo = async (value) => value ? { ...value, ...(value.ogImage ? { ogImage: await image(value.ogImage) } : {}) } : undefined;

const s = seed.siteSettings;
// ONLY=slug-a,slug-b imports just those projects, so edits made in the Studio elsewhere are kept.
const only = process.env.ONLY?.split(",").map((s) => s.trim()).filter(Boolean);
if (only) {
  const missing = only.filter((s) => !seed.projects.some((p) => p.slug === s));
  if (missing.length) { console.error(`Unknown project slug(s): ${missing.join(", ")}`); process.exit(1); }
  seed.projects = seed.projects.filter((p) => only.includes(p.slug));
}
const projectDocs = await Promise.all(
  seed.projects.map(async ({ _id, slug: sl, cover, gallery, seo: projectSeo, ...p }) => ({
    ...p,
    _id,
    _type: "project",
    ...(projectSeo ? { seo: await seo(projectSeo) } : {}),
    slug: slug(sl),
    cover: await image(cover),
    ...(gallery ? { gallery: await Promise.all(gallery.map(async (photo, i) => ({ ...await image(photo), _key: key(i) }))) } : {}),
  })),
);
const docs = only ? projectDocs : [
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
    socials: s.socials?.map((x, i) => ({ _key: key(i), ...x })),
    areasServed: s.areasServed,
    stats: s.stats.map((x, i) => ({ _key: key(i), ...x })),
    founder: { ...s.founder, photo: await image(s.founder.photo) },
    clients: await Promise.all(s.clients.map(async (c, i) => ({ _key: key(i), name: c.name, logo: await image(c.logo) }))),
    defaultSeo: await seo(s.defaultSeo),
    heroHeadline: s.heroHeadline,
    heroLead: s.heroLead,
    heroWords: s.heroWords,
    homeProjects: (s.homeProjectSlugs ?? []).map((slug, i) => ({ _type: "reference", _ref: `project-${slug}`, _key: key(i) })),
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
  ...projectDocs,
  ...await Promise.all(seed.services.map(async ({ slug: sl, seo: serviceSeo, ...x }) => ({ ...x, ...(serviceSeo ? { seo: await seo(serviceSeo) } : {}), _type: "service", slug: slug(sl) }))),
  // These quotes are already public on the live site; the client confirmed them by publishing them there.
  ...seed.testimonials.map((t) => ({ ...t, _type: "testimonial", permissionConfirmed: true })),
  ...await Promise.all(seed.posts.map(async ({ slug: sl, seo: postSeo, cover, ...post }) => ({ ...post, ...(postSeo ? { seo: await seo(postSeo) } : {}), _type: "post", slug: slug(sl), cover: await image(cover) }))),
];

const tx = client.transaction();
for (const doc of docs) tx.createOrReplace(doc);
await tx.commit();
console.log(`Imported ${docs.length} documents into ${client.config().projectId}/${client.config().dataset}.`);
