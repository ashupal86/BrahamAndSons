import sitemap from "./sitemap";
import { getAllPageSettings, getAllPostSlugs, getAllProjectSlugs } from "@/lib/sanity/fetch";

jest.mock("@/lib/sanity/fetch", () => ({ getAllPageSettings: jest.fn(), getAllPostSlugs: jest.fn(), getAllProjectSlugs: jest.fn() }));

describe("sitemap", () => {
  it("excludes noindex pages, projects and posts", async () => {
    jest.mocked(getAllPageSettings).mockResolvedValue([{ route: "work-retail", seo: { noIndex: true } }] as never);
    jest.mocked(getAllProjectSlugs).mockResolvedValue([{ slug: "private-project", _updatedAt: "2026-01-01", seo: { noIndex: true } }, { slug: "public-project", _updatedAt: "2026-01-01" }] as never);
    jest.mocked(getAllPostSlugs).mockResolvedValue([{ slug: "draft-story", _updatedAt: "2026-01-01", seo: { noIndex: true } }, { slug: "story", _updatedAt: "2026-01-01" }] as never);
    const urls = (await sitemap()).map(({ url }) => url);
    expect(urls).not.toContain("https://brahamandsons.com/work/retail");
    expect(urls).not.toContain("https://brahamandsons.com/work/project/private-project");
    expect(urls).not.toContain("https://brahamandsons.com/journal/draft-story");
    expect(urls).toContain("https://brahamandsons.com/work/project/public-project");
    expect(urls).toContain("https://brahamandsons.com/journal/story");
  });
});
