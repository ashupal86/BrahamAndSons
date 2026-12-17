import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "./client";
import { isSanityConfigured, warnSanityNotConfigured } from "./env";
import { allPostSlugsQuery, allProjectSlugsQuery, featuredProjectsQuery, postBySlugQuery, postsQuery, projectBySlugQuery, projectsByTypologyQuery, servicesQuery, siteSettingsQuery, testimonialsQuery } from "./queries";
import type { Post, Project, Service, SiteSettings, Testimonial, Typology } from "./types";

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
  if (!isSanityConfigured) { warnSanityNotConfigured(); return null as T; }
  return sanityClient.fetch<T>(groq, params);
}
export async function getSiteSettings(): Promise<SiteSettings | null> { "use cache"; cacheTag("settings"); cacheLife("max"); return query(siteSettingsQuery); }
export async function getFeaturedProjects(): Promise<Project[]> { "use cache"; cacheTag("project"); cacheLife("max"); return (await query<Project[] | null>(featuredProjectsQuery)) ?? []; }
export async function getProjectsByTypology(typology?: Typology): Promise<Project[]> { "use cache"; cacheTag("project"); cacheLife("max"); return (await query<Project[] | null>(projectsByTypologyQuery, typology ? { typology } : {})) ?? []; }
export async function getProjectBySlug(slug: string): Promise<Project | null> { "use cache"; cacheTag("project", `project:${slug}`); cacheLife("max"); return query<Project | null>(projectBySlugQuery, { slug }); }
export async function getAllProjectSlugs(): Promise<{slug:string;_updatedAt:string}[]> { "use cache"; cacheTag("project"); cacheLife("max"); return (await query<{slug:string;_updatedAt:string}[] | null>(allProjectSlugsQuery)) ?? []; }
export async function getServices(): Promise<Service[]> { "use cache"; cacheTag("service"); cacheLife("max"); return (await query<Service[] | null>(servicesQuery)) ?? []; }
export async function getTestimonials(): Promise<Testimonial[]> { "use cache"; cacheTag("testimonial"); cacheLife("max"); return (await query<Testimonial[] | null>(testimonialsQuery)) ?? []; }
export async function getPosts(): Promise<Post[]> { "use cache"; cacheTag("post"); cacheLife("max"); return (await query<Post[] | null>(postsQuery)) ?? []; }
export async function getPostBySlug(slug: string): Promise<Post | null> { "use cache"; cacheTag("post", `post:${slug}`); cacheLife("max"); return query<Post | null>(postBySlugQuery, { slug }); }
export async function getAllPostSlugs(): Promise<{slug:string;_updatedAt:string}[]> { "use cache"; cacheTag("post"); cacheLife("max"); return (await query<{slug:string;_updatedAt:string}[] | null>(allPostSlugsQuery)) ?? []; }
