import type { MetadataRoute } from "next";
import { getAllPostSlugs, getAllProjectSlugs } from "@/lib/sanity/fetch";
import { typologyLinks } from "@/components/project-list";
const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getAllProjectSlugs(), getAllPostSlugs()]);
  const staticRoutes = ["", "/work", ...typologyLinks.filter(item => item.value).map(item => `/work/${item.slug}`), "/services", "/journal", "/contact", "/privacy"];
  return [...staticRoutes.map(path => ({ url: new URL(path, origin).toString() })), ...projects.map(item => ({ url: new URL(`/work/project/${item.slug}`, origin).toString(), lastModified: item._updatedAt })), ...posts.map(item => ({ url: new URL(`/journal/${item.slug}`, origin).toString(), lastModified: item._updatedAt }))];
}
