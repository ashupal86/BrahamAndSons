"use client";

import { useEffect, useRef } from "react";

export function ScrollStoryMotion({ children }: { count: number; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = Array.from(element.querySelectorAll<HTMLElement>("[data-story-frame]"));
    frames.forEach((frame) => frame.classList.add("story-motion-ready"));
    const reveal = new IntersectionObserver((items) => items.forEach((item) => { if (item.isIntersecting) { item.target.classList.add("is-revealed"); reveal.unobserve(item.target); } }), { threshold: 0.2 });
    frames.forEach((frame) => reveal.observe(frame));
    const updateTrack = () => { const rect = element.getBoundingClientRect(); element.style.setProperty("--story-progress", String(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height)))); };
    updateTrack();
    window.addEventListener("scroll", updateTrack, { passive: true }); window.addEventListener("resize", updateTrack);
    return () => { reveal.disconnect(); window.removeEventListener("scroll", updateTrack); window.removeEventListener("resize", updateTrack); };
  }, []);
  return <div ref={root} className="scroll-story-motion">{children}</div>;
}
