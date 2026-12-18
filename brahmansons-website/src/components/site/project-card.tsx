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
}: {
  project: Project;
  preload?: boolean;
  sizes?: string;
  aspect?: string;
  headingLevel?: "h2" | "h3";
}) {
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
              className="transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          )}
        </div>
        <H className="mt-4 text-2xl leading-tight md:text-[28px]">{project.title}</H>
      </Link>
      <TitleBlock project={project} compact className="mt-1" />
    </article>
  );
}
