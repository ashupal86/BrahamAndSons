"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = { title: string; slug: string; typology: string };

export function HeroReelMotion({ slides }: { slides: Slide[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const userPaused = useRef(false);
  const selectedIndex = useRef(0);
  const blockers = useRef(new Set<string>());
  const advance = useRef<((index: number) => void) | null>(null);
  const tweenRef = useRef<{ pause: () => void; resume: () => void; kill: () => void } | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || reduced) return;
    let generation = 0;
    let ctx: { revert: () => void } | undefined;
    let tween: { pause: () => void; resume: () => void; kill: () => void } | undefined;
    const currentGeneration = ++generation;
    blockers.current.add("offscreen");
    if (document.hidden) blockers.current.add("hidden");
    const activate = () => {
      const schedule = window.requestIdleCallback ?? ((cb: IdleRequestCallback) => window.setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 0 } as IdleDeadline), 0));
      schedule(() => {
        if (currentGeneration !== generation || !root.current) return;
        void import("gsap").then(async (module) => {
          if (currentGeneration !== generation || !root.current) return;
          const gsap = module.default;
          const reel = root.current?.parentElement;
          if (!reel) return;
          const slidesEls = gsap.utils.toArray<HTMLElement>("[data-hero-slide]", reel);
          const fills = gsap.utils.toArray<HTMLElement>("[data-hero-progress]", root.current);
          const imageEls = slidesEls.map((el) => el.querySelector<HTMLImageElement>("img"));
          let ScrollTriggerModule: typeof import("gsap/ScrollTrigger") | undefined;
          if (window.matchMedia("(min-width: 1024px)").matches) ScrollTriggerModule = await import("gsap/ScrollTrigger");
          if (currentGeneration !== generation || !root.current) return;
          ctx = gsap.context(() => {
            slidesEls.forEach((el, index) => gsap.set(el, { autoAlpha: index === selectedIndex.current ? 1 : 0, clipPath: index === selectedIndex.current ? "inset(0)" : "inset(0 0 0 100%)" }));
            if (window.matchMedia("(min-width: 1024px)").matches) {
              const { ScrollTrigger } = ScrollTriggerModule!;
              gsap.registerPlugin(ScrollTrigger);
              gsap.to(".hero-reel", { yPercent: 12, ease: "none", scrollTrigger: { trigger: reel.parentElement, start: "top top", end: "bottom top", scrub: true } });
              const panel = reel.parentElement?.querySelector<HTMLElement>(".hero-copy-panel");
              if (panel) gsap.to(panel, { yPercent: -8, ease: "none", scrollTrigger: { trigger: reel.parentElement, start: "top top", end: "bottom top", scrub: true } });
            }
          }, reel);
          const cycle = (index: number) => {
            const next = (index + 1) % slides.length;
            const tl = gsap.timeline({ onComplete: () => {
              selectedIndex.current = next;
              slidesEls.forEach((el, i) => { el.dataset.active = i === next ? "true" : "false"; el.setAttribute("aria-hidden", i === next ? "false" : "true"); const anchor = el.querySelector("a"); if (anchor) anchor.tabIndex = i === next ? 0 : -1; });
              const caption = reel.querySelector<HTMLElement>(".hero-reel-caption");
              gsap.to(caption, { autoAlpha: 0, y: -12, duration: 0.2, onComplete: () => { setActive(next); gsap.fromTo(caption, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3 }); } });
              cycle(next);
            } });
            tl.set(slidesEls[next], { autoAlpha: 1, clipPath: "inset(0 0 0 100%)" })
              .to(imageEls[index], { scale: 1.05, xPercent: -4, duration: 1.4, ease: "power3.inOut" }, 0)
              .to(slidesEls[next], { clipPath: "inset(0)", duration: 1.4, ease: "power3.inOut" }, 0)
              .fromTo(imageEls[next], { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "power3.inOut" }, 0)
              .to(fills[index], { scaleX: 1, duration: 6, ease: "none" }, 0)
              .call(() => { if (imageEls[next]) imageEls[next]!.loading = "eager"; }, [], 5)
              .to(imageEls[next], { scale: 1.06, duration: 4.6, ease: "none" }, 1.4)
              .set(slidesEls[index], { autoAlpha: 0, clipPath: "inset(0 0 0 100%)" }, 1.4);
            tween = tl;
            tweenRef.current = tl;
          };
          advance.current = (index) => {
            tween?.kill();
            slidesEls.forEach((el, i) => gsap.set(el, { autoAlpha: i === index ? 1 : 0, clipPath: i === index ? "inset(0)" : "inset(0 0 0 100%)" }));
            fills.forEach((fill, i) => gsap.set(fill, { scaleX: i < index ? 1 : 0 }));
            selectedIndex.current = index;
            setActive(index);
            cycle(index);
            if (userPaused.current || blockers.current.size > 0) tweenRef.current?.pause();
          };
          if (currentGeneration === generation) {
            cycle(selectedIndex.current);
            if (userPaused.current || blockers.current.size > 0 || document.hidden) tween?.pause();
          }
        }).catch(() => undefined);
      });
    };
    if (document.readyState === "complete") activate();
    else window.addEventListener("load", activate, { once: true });
    const rootEl = root.current?.parentElement;
    if (!rootEl) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) blockers.current.delete("offscreen");
      else blockers.current.add("offscreen");
      syncPause();
    });
    const syncPause = () => {
      const shouldPause = blockers.current.size > 0 || userPaused.current || document.hidden;
      if (shouldPause) tween?.pause();
      else tween?.resume();
    };
    const visibility = () => { if (document.hidden) blockers.current.add("hidden"); else blockers.current.delete("hidden"); syncPause(); };
    observer.observe(rootEl);
    document.addEventListener("visibilitychange", visibility);
    const hero = root.current?.closest("section");
    const pointerEnter = () => { blockers.current.add("pointer"); syncPause(); };
    const pointerLeave = () => { blockers.current.delete("pointer"); syncPause(); };
    const focusIn = () => { blockers.current.add("focus"); syncPause(); };
    const focusOut = (event: FocusEvent) => { if (!hero?.contains(event.relatedTarget as Node | null)) { blockers.current.delete("focus"); syncPause(); } };
    hero?.addEventListener("pointerenter", pointerEnter);
    hero?.addEventListener("pointerleave", pointerLeave);
    hero?.addEventListener("focusin", focusIn);
    hero?.addEventListener("focusout", focusOut);
    return () => { generation++; window.removeEventListener("load", activate); observer.disconnect(); document.removeEventListener("visibilitychange", visibility); hero?.removeEventListener("pointerenter", pointerEnter); hero?.removeEventListener("pointerleave", pointerLeave); hero?.removeEventListener("focusin", focusIn); hero?.removeEventListener("focusout", focusOut); ctx?.revert(); tween?.kill(); tweenRef.current = null; advance.current = null; };
  }, [slides.length, reduced]);

  if (!slides.length) return null;
  const choose = (index: number) => {
    if (reduced || !advance.current) {
      root.current?.parentElement?.querySelectorAll<HTMLElement>("[data-hero-slide]").forEach((el, i) => { el.style.opacity = i === index ? "1" : "0"; el.style.visibility = i === index ? "visible" : "hidden"; el.dataset.active = i === index ? "true" : "false"; el.setAttribute("aria-hidden", i === index ? "false" : "true"); const anchor = el.querySelector("a"); if (anchor) anchor.tabIndex = i === index ? 0 : -1; });
      selectedIndex.current = index;
      setActive(index);
    } else if (advance.current) advance.current(index);
    else { selectedIndex.current = index; setActive(index); }
  };
  const tweenPause = (pause: boolean) => { if (pause) tweenRef.current?.pause(); else tweenRef.current?.resume(); };
  const togglePause = () => { userPaused.current = !userPaused.current; setPaused(userPaused.current); if (userPaused.current) blockers.current.add("user"); else blockers.current.delete("user"); tweenPause(userPaused.current || blockers.current.size > 0); };
  return <div ref={root} className="hero-reel-controls">
    <div className="hero-reel-caption" aria-live="off"><Link href={`/work/project/${slides[active].slug}`} className="hero-reel-title">{slides[active].title}</Link><span>{slides[active].typology}</span><span className="hero-reel-counter">{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
      <div className="hero-reel-segments">{slides.map((slide, index) => <button type="button" key={slide.slug} aria-label={`Show ${slide.title}`} aria-current={index === active ? "true" : undefined} onClick={() => choose(index)} data-hero-segment={index}><span data-hero-progress style={{ transform: `scaleX(${index < active ? 1 : 0})` }} /></button>)}</div>
      {slides.length > 1 && !reduced && <button className="hero-reel-pause" type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} aria-pressed={paused} onClick={togglePause}>{paused ? "Play" : "Pause"}</button>}
    </div>
  </div>;
}
