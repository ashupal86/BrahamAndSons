import manifest from "./manifest";

describe("app manifest", () => {
  it("defines the Makrana and obsidian theme colours", () => {
    const result = manifest();
    expect(result.background_color).toBe("#F5F5F0");
    expect(result.theme_color).toBe("#18181A");
  });

  it("includes 192, 512, and maskable-512 icons with expected sizes and purposes", () => {
    const result = manifest();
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
