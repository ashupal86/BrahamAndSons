import type { ImageLoaderProps } from "next/image";

/**
 * next/image loader: Sanity CDN URLs are resized and converted to AVIF/WebP by Sanity;
 * local /media/* files go through the built-in Next optimiser.
 */
export function contentImageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.startsWith("https://cdn.sanity.io/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    return url.toString();
  }
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}

/** Absolute URL for Open Graph / JSON-LD. */
export function absoluteImageUrl(src: string, width = 1200): string {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
  if (src.startsWith("https://cdn.sanity.io/")) return `${src}?w=${width}&auto=format`;
  return new URL(src, site).toString();
}
