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

    const highlight = (next: number) => zones.forEach((zone, i) => zone.classList.toggle("is-active", i === next % zones.length));
    highlight(0);

    const step = () => {
      if (!inView || paused || document.hidden || words.length < 2) return;
      const next = (index + 1) % words.length;
      const outgoing = words[index];
      const incoming = words[next];
      // Web Animations API (no animation library on the home page): set the end state, animate from the start.
      const timing = { duration: 600, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" };
      const box = outgoing.parentElement;
      if (box && typeof box.animate === "function") {
        const from = box.offsetWidth;
        box.style.width = `${incoming.offsetWidth}px`;
        box.animate([{ width: `${from}px` }, { width: box.style.width }], timing);
        outgoing.style.opacity = "0";
        incoming.style.opacity = "1";
        outgoing.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], timing);
        incoming.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], timing);
      }
      index = next;
      highlight(next);
    };

    const interval = window.setInterval(step, 3200);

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
