import seed from "@/content/seed.json";
import type { Post, Project, Service, SiteSettings, Testimonial, Typology } from "./types";

/**
 * Local content source: the original brahamandsons.com content, used whenever Sanity is not configured.
 * Mirrors the GROQ queries in ./queries so pages behave the same with either source.
 */
const projects = (seed.projects as Project[]).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

export const seedContent = {
  siteSettings: seed.siteSettings as SiteSettings,
  pages: seed.pages as import("./types").PageSettings[],
  featuredProjects: (): Project[] => projects.filter((p) => p.featured),
  projectsByTypology: (typology?: Typology): Project[] => projects.filter((p) => !typology || p.typology === typology),
  projectBySlug: (slug: string): Project | null => projects.find((p) => p.slug === slug) ?? null,
  projectSlugs: () => projects.map(({ slug, seo, typology }) => ({ slug, _updatedAt: "", seo: { ...seo, noIndex: seo?.noIndex ?? (typology === "retail" || typology === "commercial-building") } })),
  services: (): Service[] => (seed.services as Service[]).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
  testimonials: (): Testimonial[] => seed.testimonials as Testimonial[],
  posts: (): Post[] => seed.posts as Post[],
};
