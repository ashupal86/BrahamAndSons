import type { Project } from "@/lib/sanity/types";

export const HOME_WORK_LIMIT = 5;

/**
 * Splits projects for the home page: three distinct built projects for the story, and the five
 * projects picked in the CMS for the work carousel (falls back to the first five built projects).
 */
export function getHomeProjectSections(projects: Project[], picks: string[] = []) {
  const usedPhotos = new Set<string>();
  const story = projects.filter((project) => {
    const photo = project.cover?.url;
    if (!photo || project.concept || usedPhotos.has(photo)) return false;
    usedPhotos.add(photo);
    return true;
  }).slice(0, 3);
  const withCover = projects.filter((project) => project.cover);
  const picked = picks.map((slug) => withCover.find((project) => project.slug === slug)).filter((project): project is Project => Boolean(project));
  const fallback = [...withCover.filter((project) => !project.concept), ...withCover.filter((project) => project.concept)];
  const work = (picked.length ? picked : fallback).slice(0, HOME_WORK_LIMIT);
  return { story, work };
}
