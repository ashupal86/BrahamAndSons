"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ContentImage } from "@/components/content-image";
import { typologyLabels, projectPlace } from "@/lib/content/labels";
import type { Picture, Project, Scope } from "@/lib/sanity/types";

type Entry = { project: Project; images: Picture[] };
const scopeLabels: Record<Scope, string> = { design: "Design", "design-build": "Design + build", consultancy: "Consultancy" };

export function WorkIndexMotion({ entries }: { entries: Entry[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let revert: (() => void) | undefined;
    let generation = 0;
    const setup = () => {
      revert?.();
      revert = undefined;
      const currentGeneration = ++generation;
      if (!media.matches) return;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, scrollTriggerModule]) => {
        if (currentGeneration !== generation || !media.matches || !rootRef.current || !trackRef.current) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        // Mobile address bars resize the viewport while scrolling; do not re-measure the pin on that.
        ScrollTrigger.config({ ignoreMobileResize: true });
        const context = gsap.context(() => {
          const carousel = rootRef.current?.querySelector<HTMLElement>(".work-index-carousel");
          const currentTrack = trackRef.current;
          if (!carousel || !currentTrack) return;
          root.classList.add("is-enhanced");
          // Pin the whole section so its heading stays on screen while the cards move.
          const pinTarget = root.closest<HTMLElement>("section") ?? root.parentElement ?? root;
          const distance = () => Math.max(0, currentTrack.scrollWidth - carousel.clientWidth);
          const activeCard = () => {
            const carouselRect = carousel.getBoundingClientRect();
            const center = carouselRect.left + carouselRect.width / 2;
            const cards = Array.from(currentTrack.querySelectorAll<HTMLElement>(".work-index-card"));
            const visible = cards.filter((card) => { const rect = card.getBoundingClientRect(); return rect.left >= carouselRect.left && rect.right <= carouselRect.right; });
            return [...(visible.length ? visible : cards)].sort((a, b) => {
              const aRect = a.getBoundingClientRect(); const bRect = b.getBoundingClientRect();
              return Math.abs(aRect.left + aRect.width / 2 - center) - Math.abs(bRect.left + bRect.width / 2 - center);
            })[0];
          };
          // Pick the centred card on every frame of the eased (scrubbed) tween, not only on scroll events,
          // so the active card matches where the track actually comes to rest.
          const syncActive = () => {
            const card = activeCard();
            const index = card ? Number(card.dataset.index) : -1;
            if (index >= 0) setExpanded((current) => current === index ? current : index);
          };
          const cardCount = currentTrack.querySelectorAll(".work-index-card").length;
          gsap.to(currentTrack, { x: () => -distance(), ease: "none", onUpdate: syncActive, scrollTrigger: {
            id: "work-index-carousel", trigger: pinTarget, start: "top 56px", end: () => `+=${Math.max(window.innerHeight, distance())}`, scrub: 1, pin: pinTarget, invalidateOnRefresh: true,
            // Come to rest with a card centred (track padding makes card i centred at progress i/(n-1)).
            snap: cardCount > 1 ? { snapTo: 1 / (cardCount - 1), duration: { min: 0.2, max: 0.6 }, ease: "power2.out" } : undefined,
            onUpdate: (trigger) => { if (progressRef.current) progressRef.current.style.width = `${trigger.progress * 100}%`; },
          } });
          revert = () => { root.classList.remove("is-enhanced"); context.revert(); };
        }, root);
      });
    };
    media.addEventListener("change", setup);
    // Load GSAP only when the carousel is about one screen away, so pages where it sits below the fold
    // (home) do not pay for it during load; pinning happens before it scrolls into view.
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "undefined") setup();
    else {
      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer?.disconnect();
        setup();
      }, { rootMargin: "100% 0px" });
      observer.observe(root);
    }
    return () => { generation += 1; observer?.disconnect(); media.removeEventListener("change", setup); revert?.(); };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setExpanded(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const carousel = root?.querySelector<HTMLElement>(".work-index-carousel");
    const track = trackRef.current;
    if (!root || !carousel || !track) return;
    const desktopMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (desktopMotion) return;
    const observer = new IntersectionObserver((records) => {
      const candidates = records.filter((record) => record.isIntersecting && record.intersectionRatio >= 0.9);
      const center = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
      const card = candidates.sort((a, b) => Math.abs(a.boundingClientRect.left + a.boundingClientRect.width / 2 - center) - Math.abs(b.boundingClientRect.left + b.boundingClientRect.width / 2 - center))[0]?.target as HTMLElement | undefined;
      if (card) setExpanded(Number(card.dataset.index));
    }, { root: carousel, threshold: 0.9 });
    track.querySelectorAll<HTMLElement>(".work-index-card").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const carousel = rootRef.current?.querySelector<HTMLElement>(".work-index-carousel");
    if (!carousel || !progressRef.current) return;
    const update = () => { const max = carousel.scrollWidth - carousel.clientWidth; progressRef.current!.style.width = `${max ? (carousel.scrollLeft / max) * 100 : 100}%`; };
    carousel.addEventListener("scroll", update, { passive: true });
    update();
    return () => carousel.removeEventListener("scroll", update);
  }, []);

  return <div ref={rootRef} className="work-index-shell">
    <div className="work-index-toolbar"><Link href="/work">See all work <span aria-hidden="true">↗</span></Link></div>
    <div className="work-index-carousel" aria-label="Selected projects"><div ref={trackRef} className="work-index-track">
      {entries.map(({ project, images }, index) => {
        const isExpanded = expanded === index;
        const photo = <ContentImage image={project.cover!} fill sizes="(min-width:1024px) 65vw, 80vw" loading={index < 2 ? "eager" : "lazy"} />;
        return <article key={project._id} data-index={index} className={`work-index-card${isExpanded ? " is-expanded" : ""}`}>
          <button type="button" className="work-index-photo" aria-expanded={isExpanded} aria-label={isExpanded ? `View ${project.title}` : `Expand ${project.title}`} onClick={() => { if (isExpanded) router.push(`/work/project/${project.slug}`); else { setExpanded(index); if (!rootRef.current?.classList.contains("is-enhanced")) document.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView?.({ behavior: "smooth", block: "nearest", inline: "center" }); } }}>{photo}</button>
          <noscript><Link className="work-index-noscript-link" href={`/work/project/${project.slug}`}>{project.title}</Link></noscript>
          <div className="work-index-details" aria-hidden={!isExpanded}><h3>{project.title}</h3><p>{[typologyLabels[project.typology], projectPlace(project)?.value].filter(Boolean).join(" · ")}</p>{project.scope && <p>{scopeLabels[project.scope]}</p>}<p>{images.length} {images.length === 1 ? "photo" : "photos"}</p><Link tabIndex={isExpanded ? 0 : -1} href={`/work/project/${project.slug}`}>View project <span aria-hidden="true">↗</span></Link></div>
        </article>;
      })}
    </div></div>
    <div className="work-index-progress" aria-hidden="true"><span ref={progressRef} /></div>
  </div>;
}
