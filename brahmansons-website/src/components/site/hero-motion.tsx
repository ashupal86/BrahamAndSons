"use client";

import { useEffect, useRef } from "react";

/**
 * Rotates the "Interiors for …" word and highlights the matching floor-plan zone.
 * Pauses while the visitor hovers or focuses the hero (so their own choice stays highlighted),
 * when the hero is off screen or the tab is hidden, and does nothing with reduced motion.
 */
export function HeroMotion() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = root.current?.closest("section");
    if (!hero || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const words = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-word]"));
    const zones = Array.from(hero.querySelectorAll<SVGElement>("[data-zone]"));
    let index = 0;
    let inView = false;
    let paused = false;
    let gsap: typeof import("gsap").gsap | undefined;

    const highlight = (next: number) => zones.forEach((zone, i) => zone.classList.toggle("is-active", i === next % zones.length));
    highlight(0);

    const step = () => {
      if (!inView || paused || document.hidden || words.length < 2) return;
      const next = (index + 1) % words.length;
      const outgoing = words[index];
      const incoming = words[next];
      if (gsap) {
        const box = outgoing.parentElement;
        gsap.set(incoming, { yPercent: 100, autoAlpha: 1 });
        if (box) gsap.to(box, { width: incoming.offsetWidth, duration: 0.6, ease: "power3.out" });
        gsap.to(outgoing, { yPercent: -100, autoAlpha: 0, duration: 0.6, ease: "power3.out" });
        gsap.to(incoming, { yPercent: 0, duration: 0.6, ease: "power3.out" });
      }
      index = next;
      highlight(next);
    };

    const interval = window.setInterval(step, 3200);
    void import("gsap").then((module) => { gsap = module.gsap; });

    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    observer.observe(hero);
    const pause = () => { paused = true; };
    const resume = () => { paused = false; highlight(index); };
    const onZoneEnter = (event: Event) => { zones.forEach((zone) => zone.classList.toggle("is-active", zone === event.currentTarget)); };
    zones.forEach((zone) => { zone.addEventListener("pointerenter", onZoneEnter); zone.addEventListener("focus", onZoneEnter); });
    hero.addEventListener("pointerenter", pause);
    hero.addEventListener("pointerleave", resume);
    hero.addEventListener("focusin", pause);
    hero.addEventListener("focusout", resume);
    return () => {
      window.clearInterval(interval);
      observer.disconnect();
      zones.forEach((zone) => { zone.removeEventListener("pointerenter", onZoneEnter); zone.removeEventListener("focus", onZoneEnter); });
      hero.removeEventListener("pointerenter", pause);
      hero.removeEventListener("pointerleave", resume);
      hero.removeEventListener("focusin", pause);
      hero.removeEventListener("focusout", resume);
    };
  }, []);
  return <div ref={root} hidden />;
}
