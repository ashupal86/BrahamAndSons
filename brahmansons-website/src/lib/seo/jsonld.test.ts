import { seedContent } from "@/lib/sanity/seed";
import { businessJsonLd, breadcrumbJsonLd, projectJsonLd, postJsonLd, serializeJsonLd } from "./jsonld";

describe("JSON-LD builders", () => {
  it("builds local business structured data from settings", () => {
    const result = businessJsonLd({ ...seedContent.siteSettings, name: "Braham & Sons", phone: "+911234567890", whatsapp: "+911234567890", email: "hello@example.com", address: { street: "1 Main Rd", locality: "Sector 1", city: "Noida", region: "UP", postalCode: "201301", country: "IN" }, areasServed: ["Delhi NCR"], socials: [{ platform: "Instagram", url: "https://instagram.com/example" }] });
    expect(result).toMatchObject({ "@type": "HomeAndConstructionBusiness", telephone: "+911234567890", areaServed: ["Delhi NCR"] });
  });
  it("creates ordered breadcrumbs", () => expect(breadcrumbJsonLd([{ name: "Home", url: "/" }]).itemListElement[0]).toMatchObject({ position: 1, name: "Home" }));
  it("escapes script-closing input", () => expect(serializeJsonLd({ value: "</script>" })).not.toContain("</script>"));
  it("includes CreativeWork and breadcrumb data for projects", () => {
    const result = projectJsonLd({ _id: "p1", title: "Oak House", slug: "oak-house", typology: "home", city: "Noida", year: 2026, scope: "design", summary: "A family home" });
    expect(result["@graph"].map(item => item["@type"])).toEqual(["CreativeWork", "BreadcrumbList"]);
  });
  it("includes Article and breadcrumb data for journal posts", () => {
    const result = postJsonLd({ _id: "n1", title: "Design notes", slug: "design-notes", excerpt: "Notes", publishedAt: "2026-12-18" });
    expect(result["@graph"].map(item => item["@type"])).toEqual(["Article", "BreadcrumbList"]);
  });
});
