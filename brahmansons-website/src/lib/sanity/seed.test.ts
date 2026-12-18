import { seedContent } from "./seed";

describe("seed content (original site)", () => {
  it("has the six original portfolio projects, each with a cover and alt text", () => {
    const projects = seedContent.projectsByTypology();
    expect(projects).toHaveLength(6);
    for (const p of projects) {
      expect(p.cover?.url).toMatch(/^\/media\/work\//);
      expect(p.cover?.alt.length).toBeGreaterThan(10);
    }
  });

  it("filters by typology and finds by slug", () => {
    expect(seedContent.projectsByTypology("hospitality").map((p) => p.slug)).toEqual(["cafe-interior-design", "restaurant-interior"]);
    expect(seedContent.projectBySlug("corporate-office-workspace")?.areaSqft).toBe(5000);
    expect(seedContent.projectBySlug("missing")).toBeNull();
  });

  it("uses the contact details from the live site", () => {
    expect(seedContent.siteSettings.email).toBe("info@brahamandsons.com");
    expect(seedContent.siteSettings.whatsapp).toBe("+918920372862");
  });
});
