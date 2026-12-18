import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Braham & Sons",
    short_name: "Braham & Sons",
    description:
      "Commercial architecture and luxury interiors in Delhi NCR — designed and built by one team.",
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
