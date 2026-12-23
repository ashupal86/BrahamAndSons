import { seedContent } from "./seed";

describe("seed content (original site)", () => {
  it("keeps the original projects and the brochure imports, each with a cover and alt text", () => {
    const projects = seedContent.projectsByTypology();
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of ["modern-home-interior", "restaurant-interior", "coworking-office-interior", "bhutani-alphathum-workspace", "terracotta-jali-residence"]) {
      expect(slugs).toContain(slug);
    }
    for (const p of projects) {
      expect(p.cover?.url).toMatch(/^\/media\/work\//);
      expect(p.cover?.alt.length).toBeGreaterThan(10);
    }
  });

  it("filters by typology and finds by slug", () => {
    const hospitality = seedContent.projectsByTypology("hospitality");
    expect(hospitality.every((p) => p.typology === "hospitality")).toBe(true);
    expect(hospitality.map((p) => p.slug)).toEqual(expect.arrayContaining(["cafe-interior-design", "restaurant-interior"]));
    expect(seedContent.projectBySlug("corporate-office-workspace")?.areaSqft).toBe(5000);
    expect(seedContent.projectBySlug("missing")).toBeNull();
  });

  it("provides all website copy that components read from settings and pages", () => {
    const s = seedContent.siteSettings;
    for (const text of [s.heroLead, s.ctaLabel, s.ctaLabelShort, s.whatsappMessage, s.serviceRegion, ...s.heroHeadline, ...s.heroWords, ...Object.values(s.sectionTitles)]) expect(text?.trim()).toBeTruthy();
    for (const list of [s.story, s.process, s.values]) expect(list.every((beat) => beat.title && beat.text)).toBe(true);
    expect(s.story).toHaveLength(3);
    for (const route of ["work", "services", "studio-profile", "journal", "contact"] as const) {
      const page = seedContent.pages.find((p) => p.route === route);
      expect(page?.heading).toBeTruthy();
      expect(page?.intro).toBeTruthy();
    }
    expect(seedContent.pages.find((p) => p.route === "privacy")?.body?.length).toBeGreaterThan(0);
  });

  it("uses the contact details from the live site", () => {
    expect(seedContent.siteSettings.email).toBe("info@brahamandsons.com");
    expect(seedContent.siteSettings.whatsapp).toBe("+918920372862");
  });
});
