/**
 * @jest-environment node
 *
 * Checks the live Sanity dataset against what the website needs, using the site's own GROQ queries.
 * Read-only, no token (the dataset is public). Skipped unless SANITY_INTEGRATION=1, so `npm test`
 * stays offline; CI runs it in the "Sanity to website" job.
 */
import { createClient } from "next-sanity";
import {
  allPageSettingsQuery,
  projectsByTypologyQuery,
  servicesQuery,
  siteSettingsQuery,
} from "./queries";
import type { PageRoute, PageSettings, Project, Service, SiteSettings } from "./types";

const run = process.env.SANITY_INTEGRATION === "1" ? describe : describe.skip;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";

const client = createClient({
  projectId: projectId || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01",
  useCdn: false,
});

const typologies = ["home", "office", "hospitality", "retail", "commercial-building"];
const routes: PageRoute[] = ["home", "work", "services", "studio-profile", "journal", "contact", "privacy", "work-office", "work-home", "work-hospitality", "work-retail", "work-commercial-building"];
const sanityImage = new RegExp(`^https://cdn\\.sanity\\.io/images/${projectId}/`);

run("Sanity content the website depends on", () => {
  let settings: SiteSettings;
  let projects: Project[];
  let services: Service[];
  let pages: PageSettings[];

  beforeAll(async () => {
    expect(projectId).not.toBe("");
    [settings, projects, services, pages] = await Promise.all([
      client.fetch<SiteSettings>(siteSettingsQuery),
      client.fetch<Project[]>(projectsByTypologyQuery, { typology: null }),
      client.fetch<Service[]>(servicesQuery),
      client.fetch<PageSettings[]>(allPageSettingsQuery),
    ]);
  }, 30_000);

  it("has the site settings the header, footer and contact block show", () => {
    expect(settings?.name).toBeTruthy();
    expect(settings.phone).toMatch(/\d{5}/);
    expect(settings.email).toMatch(/@/);
    expect(settings.address?.city).toBeTruthy();
  });

  it("has one hero word per floor-plan room, in order", () => {
    expect(settings.heroWords).toHaveLength(4);
  });

  it("picks at most five home projects, all of them existing projects with a cover", () => {
    const picks = settings.homeProjectSlugs ?? [];
    expect(picks.length).toBeLessThanOrEqual(5);
    for (const slug of picks) {
      expect(slug).toBeTruthy();
      expect(projects.find((p) => p.slug === slug)?.cover?.url).toBeTruthy();
    }
  });

  it("has projects with unique slugs, a known type and described images", () => {
    expect(projects.length).toBeGreaterThan(0);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      expect(p.title).toBeTruthy();
      expect(typologies).toContain(p.typology);
      for (const image of [p.cover, ...(p.gallery ?? [])].filter(Boolean)) {
        expect(image!.url).toMatch(sanityImage);
        expect(image!.alt?.trim()).toBeTruthy();
      }
    }
  });

  it("has a search title and description for every project", () => {
    for (const p of projects) {
      expect({ slug: p.slug, title: Boolean(p.seo?.title), description: Boolean(p.seo?.description) }).toEqual({ slug: p.slug, title: true, description: true });
    }
  });

  it("has services with slugs for the services page anchors", () => {
    expect(services.length).toBeGreaterThan(0);
    for (const s of services) expect(s.slug).toBeTruthy();
  });

  it("has a page settings entry for every fixed page", () => {
    const present = new Set(pages.map((p) => p.route));
    expect(routes.filter((route) => !present.has(route))).toEqual([]);
  });
});
