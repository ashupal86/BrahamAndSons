/**
 * Cache Components requires generateStaticParams to return at least one entry.
 * Before any document is published (or before Sanity is configured) there are none,
 * so fall back to a slug that no document can have; its page renders notFound().
 */
export const PLACEHOLDER_SLUG = "__no-content-yet__";

export function slugParams(items: ReadonlyArray<{ slug: string }>): { slug: string }[] {
  return items.length > 0 ? items.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}
