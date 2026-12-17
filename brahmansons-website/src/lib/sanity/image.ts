import { createImageUrlBuilder } from "@sanity/image-url";
import type { ImageLoaderProps } from "next/image";
// Built from project config only, so importing this never pulls in the API client.
const builder = createImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
});
export function urlFor(source: Parameters<typeof builder.image>[0]) { return builder.image(source); }
export function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const match = src.match(/image-([a-f\d]+)-(\d+x\d+)\.(\w+)/i);
  if (!match || !project) return src;
  return `https://cdn.sanity.io/images/${project}/${dataset}/${match[1]}-${match[2]}.${match[3]}?auto=format&fit=max&w=${width}&q=${quality ?? 75}`;
}
