import type { MetadataRoute } from "next";
const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api"] }, sitemap: new URL("/sitemap.xml", origin).toString() };
}
