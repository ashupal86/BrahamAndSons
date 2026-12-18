import type { Project } from "@/lib/sanity/types";

export function nextProject(projects: Project[], currentId: string): Project | undefined {
  if (projects.length < 2) return undefined;
  const currentIndex = projects.findIndex((project) => project._id === currentId);
  if (currentIndex < 0) return undefined;
  return projects[(currentIndex + 1) % projects.length];
}
