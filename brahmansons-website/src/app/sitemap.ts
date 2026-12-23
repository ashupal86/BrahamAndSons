import type { MetadataRoute } from "next";
import { getAllPageSettings, getAllPostSlugs, getAllProjectSlugs } from "@/lib/sanity/fetch";
import { typologyLinks } from "@/components/project-list";
const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, pages] = await Promise.all([getAllProjectSlugs(), getAllPostSlugs(), getAllPageSettings()]);
  const staticRoutes = ["", "/work", ...typologyLinks.filter(item => item.value).map(item => `/work/${item.slug}`), "/services", "/studio-profile", "/journal", "/contact", "/privacy"];
  const hiddenRoutes = new Set(pages.filter((page) => page.seo?.noIndex).map((page) => page.route));
  const routeForPath = (path: string) => path === "" ? "home" : path.replace(/^\//, "").replaceAll("/", "-");
  return [...staticRoutes.filter((path) => !hiddenRoutes.has(routeForPath(path) as import("@/lib/sanity/types").PageRoute)).map(path => ({ url: new URL(path, origin).toString() })), ...projects.filter((item) => !item.seo?.noIndex).map(item => ({ url: new URL(`/work/project/${item.slug}`, origin).toString(), lastModified: item._updatedAt })), ...posts.filter((item) => !item.seo?.noIndex).map(item => ({ url: new URL(`/journal/${item.slug}`, origin).toString(), lastModified: item._updatedAt }))];
}
