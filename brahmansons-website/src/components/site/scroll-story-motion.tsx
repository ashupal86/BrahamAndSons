"use client";

import { useEffect, useRef } from "react";

export function ScrollStoryMotion({ count, children }: { count: number; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let generation = 0;
    let revert: (() => void) | undefined;

    const activate = () => {
      revert?.();
      revert = undefined;
      const currentGeneration = ++generation;
      if (!media.matches) return;

      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, scrollTriggerModule]) => {
        if (currentGeneration !== generation || !media.matches || !root.current) return;

        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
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
        }, root);

        revert = () => {
          context.revert();
          root.current?.querySelector(".story-stage")?.classList.remove("is-pinned");
        };
      });
    };

    media.addEventListener("change", activate);
    activate();
    return () => {
      generation += 1;
      media.removeEventListener("change", activate);
      revert?.();
    };
  }, [count]);

  return <div ref={root} className="scroll-story-motion">{children}</div>;
}
