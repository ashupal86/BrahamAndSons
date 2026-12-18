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
          const steps = gsap.utils.toArray<HTMLButtonElement>("[data-story-step]", root.current);
          const track = root.current?.querySelector<HTMLElement>("[data-story-track]");
          if (!stage || !track || frames.length < 2) return;

          stage.classList.add("is-pinned");
          gsap.set(frames, { autoAlpha: 1 });
          gsap.set(frames.slice(1).map((frame) => frame.querySelector("[data-story-copy]")), { autoAlpha: 0, y: 24 });
          gsap.set(frames.slice(1).map((frame) => frame.querySelector(".story-image-wrap")), { clipPath: "inset(100% 0 0 0)" });
          gsap.set(frames.slice(1).map((frame) => frame.querySelector(".story-image-inner")), { scale: 1.12 });
          gsap.set(frames.slice(0, -1).map((frame) => frame.querySelector(".story-image-caption")), { pointerEvents: "none" });
          frames.forEach((frame, index) => {
            frame.querySelector<HTMLElement>("[data-story-copy]")?.setAttribute("aria-hidden", index === 0 ? "false" : "true");
            const caption = frame.querySelector<HTMLAnchorElement>(".story-image-caption");
            caption?.setAttribute("aria-hidden", index === 0 ? "false" : "true");
            if (caption) {
              caption.tabIndex = index === 0 ? 0 : -1;
              caption.style.visibility = index === 0 ? "visible" : "hidden";
            }
          });

          const duration = 0.9;
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top 56px",
              end: `+=${count * 90}%`,
              scrub: 0.6,
              pin: true,
              pinSpacing: true,
              onUpdate: (self) => {
                const active = Math.min(count - 1, Math.floor(self.progress * count));
                steps.forEach((step, index) => {
                  if (index === active) step.setAttribute("aria-current", "step");
                  else step.removeAttribute("aria-current");
                });
                frames.forEach((frame, index) => {
                  const copy = frame.querySelector<HTMLElement>("[data-story-copy]");
                  const caption = frame.querySelector<HTMLAnchorElement>(".story-image-caption");
                  if (copy) copy.setAttribute("aria-hidden", index === active ? "false" : "true");
                  if (caption) {
                    caption.setAttribute("aria-hidden", index === active ? "false" : "true");
                    caption.tabIndex = index === active ? 0 : -1;
                    caption.style.visibility = index === active ? "visible" : "hidden";
                  }
                });
              },
            },
          });

          gsap.set(track, { transformOrigin: "top", scaleY: 0 });
          timeline.to(track, { scaleY: 1, duration: count * duration }, 0);
          frames.forEach((frame, i) => {
            const caption = frame.querySelector<HTMLElement>(".story-image-caption");
            if (caption) gsap.set(caption, { pointerEvents: i === 0 ? "auto" : "none" });
            if (i === 0) return;
            const previous = frames[i - 1];
            const start = (i - 1) * duration;
            const outgoingCopy = previous.querySelector("[data-story-copy]");
            const incomingCopy = frame.querySelector("[data-story-copy]");
            const outgoingImage = previous.querySelector(".story-image-inner");
            const incomingWrap = frame.querySelector(".story-image-wrap");
            const incomingImage = frame.querySelector(".story-image-inner");
            timeline.to(outgoingCopy, { y: -24, autoAlpha: 0, duration: duration / 2 }, start)
              .to(incomingCopy, { y: 0, autoAlpha: 1, duration: duration / 2 }, start + duration / 2)
              .to(outgoingImage, { scale: 1.05, duration }, start)
              .to(incomingWrap, { clipPath: "inset(0% 0 0 0)", duration }, start)
              .to(incomingImage, { scale: 1, duration }, start)
              .call(() => {
                previous.querySelector<HTMLElement>(".story-image-caption")?.style.setProperty("pointer-events", "none");
                caption?.style.setProperty("pointer-events", "auto");
              }, [], start + duration);
          });

          const onStepClick = (event: Event) => {
            const button = event.currentTarget as HTMLButtonElement;
            const index = Number(button.dataset.storyStep);
            const trigger = timeline.scrollTrigger;
            if (!trigger || !Number.isFinite(index)) return;
            window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * index / (count - 1), behavior: "smooth" });
          };
          steps.forEach((step) => step.addEventListener("click", onStepClick));

          revert = () => {
            steps.forEach((step) => step.removeEventListener("click", onStepClick));
            context.revert();
            stage.classList.remove("is-pinned");
            frames.forEach((frame) => {
              frame.querySelector("[data-story-copy]")?.removeAttribute("aria-hidden");
              const caption = frame.querySelector<HTMLAnchorElement>(".story-image-caption");
              caption?.removeAttribute("aria-hidden");
              if (caption) { caption.removeAttribute("tabindex"); caption.style.visibility = ""; }
            });
          };
        }, root);

        if (!revert) revert = () => context.revert();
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
