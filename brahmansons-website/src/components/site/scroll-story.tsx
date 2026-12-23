import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import type { Project } from "@/lib/sanity/types";
import { ScrollStoryMotion } from "./scroll-story-motion";
import { Section } from "./section";

const beats = [
  ["Design", "Every square foot is planned around workflow, natural light, and material longevity before a single wall is raised."],
  ["Build", "Our in-house civil, MEP and joinery teams work directly from the drawings — no third-party hand-offs."],
  ["Deliver", "Fixed timelines, transparent billing and a turnkey handover, ready for your team on day one."],
];

export function ScrollStory({ projects, tone = "dark" }: { projects: Project[]; tone?: "light" | "dark" }) {
  const frames = projects.filter((project) => project.cover).slice(0, beats.length);
  if (!frames.length) return null;
  const total = String(frames.length).padStart(2, "0");

  return (
    <Section tone={tone} labelledBy="story-title">
      <h2 id="story-title" className="mb-8 text-3xl md:mb-12 md:whitespace-nowrap md:text-5xl">We design. We build. We deliver.</h2>
      <ScrollStoryMotion count={frames.length}>
        <div className="story-stage">
          {frames.map((project, i) => (
            <article key={project._id} data-story-frame className="story-frame" style={{ "--story-index": i, "--story-offset": `${i * 12}px` } as React.CSSProperties}>
              <div className="story-copy" data-story-copy>
                <p className="story-counter tabular text-sm text-shadow">{String(i + 1).padStart(2, "0")} / {total}</p>
                <h3 className="story-title font-display text-3xl md:text-6xl">{beats[i][0]}.</h3>
                <p className="story-body">{beats[i][1]}</p>
              </div>
              <div className="story-visual">
                <div className="story-image-wrap">
                  <ContentImage image={project.cover!} fill sizes="(max-width: 1023px) 100vw, 58vw" className="story-image-inner" />
                </div>
                <Link className="story-image-caption" href={`/work/project/${project.slug}`}>
                  {project.title} <span aria-hidden="true">·</span> {project.typology} / {project.city}
                </Link>
              </div>
            </article>
          ))}
          <nav className="story-steps" aria-label="Story steps">
            <span className="story-steps-track" aria-hidden="true"><span data-story-track /></span>
            <ol>
              {frames.map((project, i) => (
                <li key={project._id}>
                  <button type="button" data-story-step={i} aria-label={`Go to ${beats[i][0]}`} aria-current={i === 0 ? "step" : undefined}>
                    {beats[i][0]}.
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </ScrollStoryMotion>
    </Section>
  );
}
