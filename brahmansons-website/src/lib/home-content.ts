import type { Project } from "@/lib/sanity/types";

export function getHomeProjectSections(projects: Project[], heroSlug?: string) {
  const hero = projects.find((project) => project.slug === heroSlug) ?? projects[0];
  const usedPhotos = new Set(hero?.cover?.url ? [hero.cover.url] : []);
  const remaining = projects.filter((project) => {
    const photo = project.cover?.url;
    if (project._id === hero?._id || !photo || usedPhotos.has(photo)) return false;
    usedPhotos.add(photo);
    return true;
  });
  const heroReel = [hero, ...projects
    .filter((project) => project._id !== hero?._id && (project.featured || project.order !== undefined))
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))]
    .filter((project): project is Project => Boolean(project?.cover?.url))
    .filter((project, index, list) => list.findIndex((candidate) => candidate.cover?.url === project.cover?.url) === index)
    .slice(0, 5);
  return { hero, heroReel, story: remaining.slice(0, 3), work: projects.filter((project) => project.cover) };
}
