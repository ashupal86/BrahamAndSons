import { getSiteSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "./metadata";

jest.mock("@/lib/sanity/fetch", () => ({ getSiteSettings: jest.fn() }));

describe("routeMetadata", () => {
  beforeEach(() => jest.mocked(getSiteSettings).mockResolvedValue({ name: "Braham & Sons", defaultSeo: { title: "Default", description: "Default description" } } as never));

  it("prefers entity SEO, then page SEO, over route fallback", async () => {
    const metadata = await routeMetadata({ path: "/work/project/x", seo: { title: "Entity title" }, page: { route: "work", seo: { title: "Page title", description: "Page description" } }, fallback: { title: "Fallback", description: "Fallback description" } });
    expect(metadata.title).toBe("Entity title");
    expect(metadata.description).toBe("Page description");
  });

  it("marks excluded pages noindex and keeps canonical and Open Graph metadata", async () => {
    const metadata = await routeMetadata({ path: "/work/retail", noIndex: true, fallback: { title: "Retail", description: "Retail work" } });
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe("/work/retail");
    expect(metadata.openGraph).toMatchObject({ title: "Retail", description: "Retail work", url: "/work/retail" });
  });
});
