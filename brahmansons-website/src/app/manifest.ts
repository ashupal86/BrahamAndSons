import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSiteSettings();
  return {
    name: settings.name,
    short_name: settings.name,
    description: settings.defaultSeo?.description ?? settings.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F5F0",
    theme_color: "#18181A",
    icons: [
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
    ],
  };
}
