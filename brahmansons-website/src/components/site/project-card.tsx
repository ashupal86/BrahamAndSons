import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { TitleBlock } from "./title-block";
import type { Project } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  preload = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  aspect = "aspect-[4/3]",
  headingLevel: H = "h3",
  variant,
}: {
  project: Project;
  preload?: boolean;
  sizes?: string;
  aspect?: string;
  headingLevel?: "h2" | "h3";
  variant?: "reveal";
}) {
  if (variant === "reveal") {
    return <article className="reveal-card">
      <Link href={`/work/project/${project.slug}`} aria-label={project.title} className="reveal-link">
        <div className="reveal-media">
          {project.cover && <ContentImage image={project.cover} fill preload={preload} sizes={sizes} className="reveal-image" />}
        </div>
        <div className="reveal-details"><H className="text-xl leading-tight">{project.title}</H><TitleBlock project={project} compact className="mt-2" /></div>
      </Link>
    </article>;
  }
  return (
    <article className="group">
      <Link href={`/work/project/${project.slug}`} className="block focus-visible:outline-offset-4">
        <div className={cn("relative overflow-hidden bg-limewash", aspect)}>
          {project.cover && (
            <ContentImage
              image={project.cover}
              fill
              preload={preload}
              sizes={sizes}
              className="project-card-image"
            />
          )}
        </div>
        <H className="mt-4 text-2xl leading-tight md:text-[28px]">{project.title}</H>
      </Link>
      <TitleBlock project={project} compact className="mt-1" />
    </article>
  );
}
