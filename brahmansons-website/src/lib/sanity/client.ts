import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01",
  // Next caches every query ("use cache" + cacheTag) and the publish webhook revalidates by tag.
  // Reading the API CDN here could re-cache the pre-publish version right after a webhook.
  useCdn: false,
});
