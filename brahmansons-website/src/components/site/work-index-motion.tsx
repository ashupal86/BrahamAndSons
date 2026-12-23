"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContentImage } from "@/components/content-image";
import { typologyLabels } from "@/lib/content/labels";
import type { Picture, Project } from "@/lib/sanity/types";

type Entry = { project: Project; images: Picture[] };

export function WorkIndexMotion({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState({ project: 0, image: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((observations) => {
      observations.forEach((observation) => {
        if (!observation.isIntersecting) return;
        const frame = observation.target as HTMLElement;
        setActive({ project: Number(frame.dataset.projectIndex), image: Number(frame.dataset.imageIndex) });
      });
    }, { rootMargin: "-50% 0px -50% 0px" });
    rootRef.current?.querySelectorAll<HTMLElement>("[data-work-frame]").forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [entries]);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || window.matchMedia?.("(max-width: 1023px)").matches) return;
    let context: { revert: () => void } | undefined;
    void import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        rootRef.current?.querySelectorAll<HTMLElement>("[data-work-frame]").forEach((frame) => {
          const image = frame.querySelector("img");
          if (!image) return;
          gsap.fromTo(image, { scale: 1.12, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
          if (frame.dataset.imageIndex === "0") gsap.fromTo(frame, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)", ease: "none", scrollTrigger: { trigger: frame, start: "top 80%", end: "top 40%", scrub: true } });
        });
      });
    });
    return () => context?.revert();
  }, [entries]);

  useEffect(() => {
    if (!listRef.current) return;
    const activeItem = itemRefs.current[active.project];
    if (!activeItem) return;
    const mq = window.matchMedia?.("(min-width: 1024px)");
    if (!mq?.matches) return;
    const list = listRef.current;
    const offset = list.offsetTop + activeItem.offsetTop + activeItem.offsetHeight / 2 - list.parentElement!.clientHeight / 2;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    void import("gsap").then(({ gsap }) => gsap.to(list, { y: -Math.max(0, offset), duration: 0.35, ease: "power2.out", overwrite: true }));
  }, [active.project]);

  return <div ref={rootRef} className="work-index-grid">
    <div className="work-index-text">
      <ol ref={listRef} className="work-index-list">
        {entries.map(({ project }, index) => <li key={project._id} ref={(element) => { itemRefs.current[index] = element; }} className={active.project === index ? "is-active" : ""}>
          <Link href={`/work/project/${project.slug}`}>
            <span className="work-index-rule" aria-hidden="true" />
            <span className="work-index-title">{project.title}</span>
            <span className="work-index-meta">{typologyLabels[project.typology]} · {project.city} · {String(active.project === index ? active.image + 1 : 1).padStart(2, "0")} / {String(entries[index].images.length).padStart(2, "0")}</span>
          </Link>
        </li>)}
      </ol>
      <Link className="work-index-desktop-all" href="/work">See all work <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="work-index-images">
      {entries.map(({ project, images }, projectIndex) => <div key={project._id} data-work-group>
        <div className="work-index-mobile-heading"><Link href={`/work/project/${project.slug}`}><span>{project.title}</span><small>{typologyLabels[project.typology]} · {project.city}</small></Link></div>
        {images.map((image, imageIndex) => <figure key={`${image.url}-${imageIndex}`} className="work-index-frame" data-work-frame data-project-index={projectIndex} data-image-index={imageIndex}>
          <ContentImage image={image} fill sizes="(max-width: 1023px) 100vw, 50vw" loading={projectIndex === 0 && imageIndex === 0 ? "eager" : "lazy"} />
          <figcaption aria-hidden="true">{project.title}</figcaption>
        </figure>)}
      </div>)}
    </div>
  </div>;
}
