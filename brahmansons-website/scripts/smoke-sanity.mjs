#!/usr/bin/env node
/**
 * End-to-end check: content in Sanity shows up on a running website.
 *   node scripts/smoke-sanity.mjs [baseUrl]        (default http://localhost:3000)
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID (+ dataset/API version) and, for the webhook check,
 * the same SANITY_REVALIDATE_SECRET the site was started with. Read-only: nothing is written to Sanity.
 */
import { createHmac } from "node:crypto";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";
const secret = process.env.SANITY_REVALIDATE_SECRET;
if (!projectId) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set");

let failures = 0;
const check = (ok, message) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
  if (!ok) failures += 1;
};

async function groq(query) {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity query failed: ${res.status}`);
  return (await res.json()).result;
}

async function get(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  return { status: res.status, text: await res.text() };
}

/** Titles may contain & or quotes; compare against HTML-escaped forms too. */
const containsText = (html, text) => [text, text.replace(/&/g, "&amp;"), text.replace(/&/g, "&amp;").replace(/'/g, "&#x27;")].some((t) => html.includes(t));

const projects = await groq(`*[_type == "project" && defined(slug.current)]{title, "slug": slug.current, "noIndex": seo.noIndex, "seoTitle": seo.title}`);
const settings = await groq(`*[_id == "siteSettings"][0]{name, phone, "home": homeProjects[]->title}`);
check(projects.length > 0, `Sanity has ${projects.length} projects`);

for (const path of ["/", "/work", "/services", "/studio-profile", "/contact", "/journal", "/privacy"]) {
  const { status } = await get(path);
  check(status === 200, `${path} returns 200 (got ${status})`);
}

const home = await get("/");
check(containsText(home.text, settings.phone), "home shows the phone number from Sanity");
for (const title of settings.home ?? []) check(containsText(home.text, title), `home "Our work" shows "${title}"`);

for (const p of projects) {
  const page = await get(`/work/project/${p.slug}`);
  check(page.status === 200 && containsText(page.text, p.title), `/work/project/${p.slug} shows "${p.title}"`);
  if (p.seoTitle) check(containsText(page.text, `<title>${p.seoTitle}`), `  uses its Sanity search title`);
}

const sitemap = await get("/sitemap.xml");
for (const p of projects.filter((p) => !p.noIndex)) check(sitemap.text.includes(`/work/project/${p.slug}<`), `sitemap lists ${p.slug}`);

const llms = await get("/llms.txt");
check(llms.status === 200 && projects.every((p) => p.noIndex || llms.text.includes(`/work/project/${p.slug})`)), "llms.txt lists every indexed project");
const llmsPaths = [...new Set([...llms.text.matchAll(/\]\((https?:\/\/[^)#]+)/g)].map((m) => new URL(m[1]).pathname))];
const deadLinks = [];
for (const path of llmsPaths) if ((await get(path)).status !== 200) deadLinks.push(path);
check(deadLinks.length === 0, `every llms.txt link opens (${llmsPaths.length} checked${deadLinks.length ? `; broken: ${deadLinks.join(", ")}` : ""})`);

const forged = await fetch(`${base}/api/revalidate`, { method: "POST", headers: { "content-type": "application/json", "sanity-webhook-signature": "t=1,v1=forged" }, body: "{}" });
check(forged.status === 401, `webhook rejects a forged signature (got ${forged.status})`);

if (secret) {
  for (const doc of [{ _type: "project", slug: projects[0].slug }, { _type: "pageSettings", route: "home" }, { _type: "siteSettings" }]) {
    const body = JSON.stringify(doc);
    const t = Date.now();
    const v1 = createHmac("sha256", secret).update(`${t}.${body}`).digest("base64url");
    const signed = await fetch(`${base}/api/revalidate`, { method: "POST", headers: { "content-type": "application/json", "sanity-webhook-signature": `t=${t},v1=${v1}` }, body });
    const json = await signed.json().catch(() => ({}));
    check(signed.status === 200 && json.revalidated === true, `webhook accepts a signed ${doc._type} publish (refreshes ${json.tags?.join(", ") ?? "nothing"})`);
  }
} else {
  console.log("skip webhook signed check (SANITY_REVALIDATE_SECRET not set)");
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
