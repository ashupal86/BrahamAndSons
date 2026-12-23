import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import type { Beat, Project } from "@/lib/sanity/types";
import { typologyLabels, projectPlace } from "@/lib/content/labels";
import { ScrollStoryMotion } from "./scroll-story-motion";
import { Section } from "./section";

export function ScrollStory({ heading, beats, projects, tone = "dark" }: { heading: string; beats: Beat[]; projects: Project[]; tone?: "light" | "dark" }) {
  const frames = projects.filter((project) => project.cover).slice(0, beats.length);
  if (!frames.length) return null;
  return <Section tone={tone} labelledBy="story-title"><h2 id="story-title" className="mb-8 text-3xl md:mb-12 md:text-5xl">{heading}</h2><ScrollStoryMotion count={frames.length}><div className="story-timeline"><span className="story-timeline-track" aria-hidden="true"><span data-story-track /></span>{frames.map((project, index) => <article key={project._id} data-story-frame className="story-step"><div className="story-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div><div className="story-copy" data-story-copy><p className="story-counter tabular">{String(index + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}</p><h3 className="story-title font-display">{beats[index].title}.</h3><p className="story-body">{beats[index].text}</p></div><div className="story-visual"><ContentImage image={project.cover!} fill sizes="(max-width: 1023px) 100vw, 42vw" /><Link className="story-image-caption" href={`/work/project/${project.slug}`}>{project.title} <span aria-hidden="true">·</span> {[typologyLabels[project.typology], projectPlace(project)?.value].filter(Boolean).join(" / ")}</Link></div></article>)}</div></ScrollStoryMotion></Section>;
}
