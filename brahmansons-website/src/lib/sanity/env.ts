export const isSanityConfigured = Boolean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_DATASET &&
    process.env.NEXT_PUBLIC_SANITY_API_VERSION,
);

let warned = false;
export function warnSanityNotConfigured() {
  if (!isSanityConfigured && !warned) {
    console.warn("Sanity is not configured; returning empty content.");
    warned = true;
  }
}
