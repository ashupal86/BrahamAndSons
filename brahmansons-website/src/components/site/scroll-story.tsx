import { ContentImage } from "@/components/content-image";
import type { Project } from "@/lib/sanity/types";
import { ScrollStoryMotion } from "./scroll-story-motion";

const beats = [
  ["Design", "Every square foot is planned around workflow, natural light, and material longevity before a single wall is raised."],
  ["Build", "Our in-house civil, MEP and joinery teams work directly from the drawings — no third-party hand-offs."],
  ["Deliver", "Fixed timelines, transparent billing and a turnkey handover, ready for your team on day one."],
];

export function ScrollStory({ projects }: { projects: Project[] }) {
  const frames = projects.filter((project) => project.cover).slice(0, 3);
  if (!frames.length) return null;
  return <section aria-labelledby="story-title" className="container-page border-t border-border py-12 md:py-20"><h2 id="story-title" className="mb-8 text-3xl md:mb-12 md:whitespace-nowrap md:text-5xl">We design. We build. We deliver.</h2><ScrollStoryMotion count={frames.length}><div aria-hidden className="story-progress mb-5 hidden gap-2 lg:flex">{frames.map((project, i) => <span key={project._id} data-story-segment className={`h-px flex-1 ${i === 0 ? "is-active" : ""}`}/>)}</div><div className="story-stage grid gap-10 lg:grid-cols-3">{frames.map((project, i) => <article key={project._id} data-story-frame className="story-frame grid gap-5"><div className="relative aspect-[4/3] overflow-hidden bg-limewash"><ContentImage image={project.cover!} fill sizes="(max-width: 767px) 100vw, 50vw" className="story-image"/></div><div><h3 className="text-2xl">{beats[i][0]}.</h3><p className="mt-2 leading-relaxed">{beats[i][1]}</p></div></article>)}</div></ScrollStoryMotion></section>;
}
