import { absoluteImageUrl, contentImageLoader } from "./image";

describe("contentImageLoader", () => {
  it("asks the Sanity CDN for the requested width and modern formats", () => {
    const url = new URL(contentImageLoader({ src: "https://cdn.sanity.io/images/p/production/abc-800x600.jpg", width: 640, quality: 70 }));
    expect(url.searchParams.get("w")).toBe("640");
    expect(url.searchParams.get("auto")).toBe("format");
    expect(url.searchParams.get("q")).toBe("70");
  });

  it("routes local files through the Next image optimiser", () => {
    expect(contentImageLoader({ src: "/media/work/cafe.webp", width: 1080 })).toBe("/_next/image?url=%2Fmedia%2Fwork%2Fcafe.webp&w=1080&q=75");
  });
});

describe("absoluteImageUrl", () => {
  it("makes local paths absolute on the site domain", () => {
    expect(absoluteImageUrl("/media/work/cafe.webp")).toBe("https://brahamandsons.com/media/work/cafe.webp");
  });
});
