// Explicit .ts: Hostinger's build adds its own next.config.* that a bare import would resolve to.
import nextConfig from "../../next.config.ts";
import seed from "./seed.json";

/** Old-site URLs like /images/* redirect away; site media must never live under a redirected path. */
describe("media paths", () => {
  it("are not caught by any legacy redirect", async () => {
    const sources = (await nextConfig.redirects!()).map((r) => r.source.replace(/:path\*$/, ""));
    const urls = JSON.stringify(seed).match(/"url":\s*"(\/[^"]+)"/g)!.map((m) => m.split('"')[3]);
    expect(urls.length).toBeGreaterThan(5);
    for (const url of urls) {
      for (const source of sources) expect(url.startsWith(source) && source.endsWith("/")).toBe(false);
    }
  });
});
