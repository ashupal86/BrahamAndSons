import seed from "@/content/seed.json";
import { buildLlmsTxt } from "./llms";
import type { Project, Service, SiteSettings } from "@/lib/sanity/types";

describe("llms.txt", () => {
  const settings = seed.siteSettings as unknown as SiteSettings;
  const services = seed.services as unknown as Service[];
  const projects = seed.projects as unknown as Project[];
  const text = buildLlmsTxt("https://brahamandsons.com", settings, services, projects);

  it("starts with the firm name and a summary", () => {
    expect(text.startsWith(`# ${settings.name}\n\n> `)).toBe(true);
  });

  it("links every project and service with absolute URLs", () => {
    for (const p of projects) expect(text).toContain(`(https://brahamandsons.com/work/project/${p.slug})`);
    for (const s of services) expect(text).toContain(`(https://brahamandsons.com/services#${s.slug})`);
  });

  it("labels concepts instead of inventing a location", () => {
    const concept = projects.find((p) => p.concept);
    expect(concept).toBeDefined();
    expect(text).toMatch(new RegExp(`\\[${concept!.title}\\][^\\n]*3D design concept`));
  });
});
