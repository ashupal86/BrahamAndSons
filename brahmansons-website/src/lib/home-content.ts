import type { Project } from "@/lib/sanity/types";
import { typologyLabels } from "@/lib/content/labels";

export function getHeroNames(projects: Project[]) {
  const labels = [...new Set(projects.map((project) => typologyLabels[project.typology].toLowerCase()))];
  const coworking = projects.some((project) => `${project.slug} ${project.title}`.toLowerCase().includes("cowork"));
  return coworking && !labels.includes("coworking spaces") ? ["offices", "coworking spaces", ...labels.filter((label) => label !== "offices")] : labels;
}

export function getHomeProjectSections(projects: Project[]) {
  const hero = projects.find((project) => project.slug === "coworking-office-interior") ?? projects[0];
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
