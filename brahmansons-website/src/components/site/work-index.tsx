import Link from "next/link";
import type { Picture, Project } from "@/lib/sanity/types";
import { WorkIndexMotion } from "./work-index-motion";

export function getWorkIndexImages(project: Project): Picture[] {
  const images = [project.cover, ...(project.gallery ?? [])].filter((image): image is Picture => Boolean(image?.url));
  return images.filter((image, index) => images.findIndex((candidate) => candidate.url === image.url) === index);
}

export function WorkIndex({ projects }: { projects: Project[] }) {
  const entries = projects.filter((project) => project.cover?.url).map((project) => ({ project, images: getWorkIndexImages(project) }));
  if (!entries.length) return null;
  return <div className="work-index-bleed">
    <WorkIndexMotion entries={entries} />
    <div className="work-index-all"><Link href="/work">See all work <span aria-hidden="true">↗</span></Link></div>
  </div>;
}
