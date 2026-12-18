"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollStoryMotion({ count, children }: { count: number; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = root.current?.querySelector<HTMLElement>(".story-stage");
      const frames = gsap.utils.toArray<HTMLElement>("[data-story-frame]", root.current);
      const segments = gsap.utils.toArray<HTMLElement>("[data-story-segment]", root.current);
      if (!stage || frames.length < 2) return;
      stage.classList.add("is-pinned");
      gsap.set(frames.slice(1), { autoAlpha: 0 });
      const timeline = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top top", end: `+=${(count - 1) * 100}%`, scrub: 0.6, pin: true } });
      frames.forEach((frame, i) => {
        timeline.call(() => segments.forEach((segment, index) => segment.classList.toggle("is-active", index === i)), [], Math.max(0, i - 0.35));
        if (i > 0) timeline.to(frames[i - 1], { autoAlpha: 0, duration: 0.35 }, i - 0.35).to(frame, { autoAlpha: 1, duration: 0.35 }, i - 0.35);
      });
      return () => stage.classList.remove("is-pinned");
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [count], revertOnUpdate: true });
  return <div ref={root} className="scroll-story-motion">{children}</div>;
}
