"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Pins the story and cross-fades frames on scroll. Only enhances: without JS, or with
 * prefers-reduced-motion, the frames stay a normal stacked sequence.
 */
export function ScrollStoryMotion({ count, children }: { count: number; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const frames = gsap.utils.toArray<HTMLElement>("[data-story-frame]");
        const stage = root.current!;
        stage.classList.add("is-pinned");
        gsap.set(frames.slice(1), { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stage, start: "top top", end: `+=${(count - 1) * 100}%`, scrub: 0.6, pin: true },
        });
        frames.forEach((frame, i) => {
          const img = frame.querySelector(".story-image");
          // Slow push-in on every frame while it is on screen.
          tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1 }, i);
          if (i > 0) tl.to(frame, { autoAlpha: 1, duration: 0.35 }, i - 0.35);
        });
        return () => stage.classList.remove("is-pinned");
      });
    },
    { scope: root, dependencies: [count] },
  );

  return (
    <div ref={root} className="story-stage [&.is-pinned]:relative [&.is-pinned]:h-[100svh] [&.is-pinned_.story-frame]:absolute [&.is-pinned_.story-frame]:inset-0">
      {children}
    </div>
  );
}
