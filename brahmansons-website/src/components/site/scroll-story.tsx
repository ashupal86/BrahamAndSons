import { ContentImage } from "@/components/content-image";
import type { Project } from "@/lib/sanity/types";
import { ScrollStoryMotion } from "./scroll-story-motion";

/**
 * Pinned scroll story. The server renders every frame as a stacked, readable sequence
 * (what crawlers, reduced-motion users and no-JS visitors get). The client island then
 * pins the stage and cross-fades the frames with GSAP ScrollTrigger.
 */
export function ScrollStory({ projects }: { projects: Project[] }) {
  const frames = projects.filter((p) => p.cover).slice(0, 4);
  if (frames.length < 2) return null;
  return (
    <section aria-labelledby="story-title" className="relative">
      <h2 id="story-title" className="sr-only">
        Spaces we have made
      </h2>
      <ScrollStoryMotion count={frames.length}>
        {frames.map((project, i) => (
          <figure key={project._id} data-story-frame className="story-frame relative h-[100svh] w-full overflow-hidden">
            <ContentImage image={project.cover!} fill sizes="100vw" className="story-image" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/70 to-transparent pt-32 pb-10 text-makrana">
              <div className="container-page flex items-end justify-between gap-6">
                <div>
                  <p className="text-sm text-makrana/80">
                    {String(i + 1).padStart(2, "0")} of {String(frames.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-display text-3xl md:text-5xl">{project.title}</p>
                  <p className="mt-1 text-makrana/85">
                    {[project.brief, project.city].filter(Boolean).join(", ")}
                  </p>
                </div>
                <a href={`/work/project/${project.slug}`} className="hidden shrink-0 border-b border-makrana/60 pb-0.5 text-sm md:inline">
                  See this project
                </a>
              </div>
            </figcaption>
          </figure>
        ))}
      </ScrollStoryMotion>
    </section>
  );
}
