import type { Project } from "@/lib/sanity/types";

export function getHomeProjectSections(projects: Project[]) {
  const hero = projects.find((project) => project.slug === "coworking-office-interior") ?? projects[0];
  const usedPhotos = new Set(hero?.cover?.url ? [hero.cover.url] : []);
  const remaining = projects.filter((project) => {
    const photo = project.cover?.url;
    if (project._id === hero?._id || !photo || usedPhotos.has(photo)) return false;
    usedPhotos.add(photo);
    return true;
  });
  return { hero, story: remaining.slice(0, 3), work: projects.filter((project) => project.cover) };
}
