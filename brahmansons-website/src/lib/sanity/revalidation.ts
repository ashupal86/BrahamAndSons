export type RevalidationDocument = { _type?: string; slug?: string | { current?: string }; route?: string };
const supportedTypes = new Set(["siteSettings", "pageSettings", "project", "service", "testimonial", "post"]);
export function tagsForDocument(document: RevalidationDocument) {
  const type = document._type;
  if (!type || !supportedTypes.has(type)) return [];
  const tags = [type === "siteSettings" ? "settings" : type];
  const slug = typeof document.slug === "string" ? document.slug : document.slug?.current;
  if (slug && ["project", "post"].includes(type)) tags.push(`${type}:${slug}`);
  if (type === "pageSettings" && document.route) tags.push(`pageSettings:${document.route}`);
  return tags;
}
