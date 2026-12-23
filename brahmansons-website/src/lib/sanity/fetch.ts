import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "./client";
import { isSanityConfigured, warnSanityNotConfigured } from "./env";
import {
  allPostSlugsQuery,
  allProjectSlugsQuery,
  featuredProjectsQuery,
  postBySlugQuery,
  postsQuery,
  pageSettingsQuery,
  allPageSettingsQuery,
  projectBySlugQuery,
  projectsByTypologyQuery,
  servicesQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from "./queries";
import { seedContent } from "./seed";
import type { PageRoute, PageSettings, Post, Project, Service, SiteSettings, Testimonial, Typology } from "./types";

type Slug = { slug: string; _updatedAt: string };

/** Sanity when configured; otherwise the local seed (original site content). */
async function load<T>(groq: string, params: Record<string, string | null>, fallback: () => T): Promise<T> {
  if (!isSanityConfigured) {
    warnSanityNotConfigured();
    return fallback();
  }
  return (await sanityClient.fetch<T | null>(groq, params)) ?? fallback();
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("settings");
  cacheLife("max");
  return load(siteSettingsQuery, {}, () => seedContent.siteSettings);
}
export async function getPageSettings(route: PageRoute): Promise<PageSettings | undefined> {
  "use cache";
  cacheTag("pageSettings", `pageSettings:${route}`);
  cacheLife("max");
  return load(pageSettingsQuery, { route }, () => seedContent.pages.find((page) => page.route === route));
}
export async function getAllPageSettings(): Promise<PageSettings[]> {
  "use cache";
  cacheTag("pageSettings");
  cacheLife("max");
  return load(allPageSettingsQuery, {}, () => seedContent.pages);
}
export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("project");
  cacheLife("max");
  return load(featuredProjectsQuery, {}, seedContent.featuredProjects);
}
export async function getProjectsByTypology(typology?: Typology): Promise<Project[]> {
  "use cache";
  cacheTag("project");
  cacheLife("max");
  // GROQ rejects a query that references a parameter that was not sent, so always send it (null = all).
  return load(projectsByTypologyQuery, { typology: typology ?? null }, () => seedContent.projectsByTypology(typology));
}
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("project", `project:${slug}`);
  cacheLife("max");
  return load(projectBySlugQuery, { slug }, () => seedContent.projectBySlug(slug));
}
export async function getAllProjectSlugs(): Promise<(Slug & { seo?: import("./types").Seo })[]> {
  "use cache";
  cacheTag("project");
  cacheLife("max");
  return load(allProjectSlugsQuery, {}, seedContent.projectSlugs);
}
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag("service");
  cacheLife("max");
  return load(servicesQuery, {}, seedContent.services);
}
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag("testimonial");
  cacheLife("max");
  return load(testimonialsQuery, {}, seedContent.testimonials);
}
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheTag("post");
  cacheLife("max");
  return load(postsQuery, {}, seedContent.posts);
}
export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag("post", `post:${slug}`);
  cacheLife("max");
  return load(postBySlugQuery, { slug }, () => seedContent.posts().find((p) => p.slug === slug) ?? null);
}
export async function getAllPostSlugs(): Promise<(Slug & { seo?: import("./types").Seo })[]> {
  "use cache";
  cacheTag("post");
  cacheLife("max");
  return load(allPostSlugsQuery, {}, () => seedContent.posts().map(({ slug, seo }) => ({ slug, _updatedAt: "", seo })));
}
