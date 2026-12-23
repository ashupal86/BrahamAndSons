import manifest from "./manifest";
import { seedContent } from "@/lib/sanity/seed";

jest.mock("@/lib/sanity/fetch", () => ({ getSiteSettings: jest.fn(async () => seedContent.siteSettings) }));

describe("app manifest", () => {
  it("defines the Makrana and obsidian theme colours", async () => {
    const result = await manifest();
    expect(result.background_color).toBe("#F5F5F0");
    expect(result.theme_color).toBe("#18181A");
  });

  it("includes 192, 512, and maskable-512 icons with expected sizes and purposes", async () => {
    const result = await manifest();
    expect(result.icons).toEqual([
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ]);
  });
});
