import type { Project } from "@/lib/sanity/types";

/** Splits projects for the home page: three distinct built projects for the story, every project with a cover for the work carousel,
 *  built projects first and 3D concepts after them. */
export function getHomeProjectSections(projects: Project[]) {
  const usedPhotos = new Set<string>();
  const story = projects.filter((project) => {
    const photo = project.cover?.url;
    if (!photo || project.concept || usedPhotos.has(photo)) return false;
    usedPhotos.add(photo);
    return true;
  }).slice(0, 3);
  const withCover = projects.filter((project) => project.cover);
  const work = [...withCover.filter((project) => !project.concept), ...withCover.filter((project) => project.concept)];
  return { story, work };
}
