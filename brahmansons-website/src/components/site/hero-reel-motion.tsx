"use client";

import { useEffect, useRef } from "react";

export function HeroReelMotion({ slides }: { slides: number }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rootElement = root.current;
    const hero = rootElement?.closest("section");
    if (!rootElement || !hero) return;
    if (typeof IntersectionObserver === "undefined") return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (reducedMotion) return;

    let generation = 0;
    let initialized = false;
    let pageLoaded = document.readyState === "complete";
    let inView = false;
    let interactionPaused = false;
    let visibleElapsed = 0;
    let wordElapsed = 0;
    let lastTick = 0;
    let slideIndex = 0;
    let wordIndex = 0;
    let context: { revert: () => void } | undefined;
    let interval: number | undefined;
    const currentGeneration = ++generation;
    const canAnimate = () => inView && !document.hidden && !interactionPaused;
    const tick = (gsap: typeof import("gsap").gsap) => {
      const now = performance.now();
      if (lastTick && canAnimate()) {
        const delta = Math.min(now - lastTick, 200);
        visibleElapsed += delta;
        wordElapsed += delta;
      }
      lastTick = now;
      const slideNodes = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-slide]"));
      const wordNodes = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-word]"));
      if (visibleElapsed >= 5000 && slideNodes.length > 1) {
        const next = (slideIndex + 1) % slideNodes.length;
        const image = slideNodes[next].querySelector("img");
        if (image) image.loading = "eager";
      }
      if (visibleElapsed >= 6000 && slideNodes.length > 1) {
        visibleElapsed = 0;
        const next = (slideIndex + 1) % slideNodes.length;
        const incoming = slideNodes[next];
        const outgoing = slideNodes[slideIndex];
        const image = incoming.querySelector("img");
        incoming.dataset.active = "true";
        incoming.setAttribute("aria-hidden", "false");
        gsap.set(incoming, { autoAlpha: 1 });
        gsap.killTweensOf(outgoing.querySelector("img"));
        gsap.fromTo(image, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: "power2.out", onComplete: () => {
          gsap.to(image, { scale: 1.025, duration: 4.8, ease: "none" });
        } });
        gsap.to(outgoing, { autoAlpha: 0, duration: 1.2, ease: "power2.out", onComplete: () => {
          delete outgoing.dataset.active;
          outgoing.setAttribute("aria-hidden", "true");
        } });
        slideIndex = next;
      }
      if (wordElapsed >= 2800 && wordNodes.length > 1) {
        wordElapsed = 0;
        const next = (wordIndex + 1) % wordNodes.length;
        const outgoing = wordNodes[wordIndex];
        const incoming = wordNodes[next];
        const box = outgoing.parentElement;
        gsap.set(incoming, { yPercent: 100, autoAlpha: 1 });
        if (box) gsap.to(box, { width: incoming.offsetWidth, duration: 0.6, ease: "power3.out" });
        gsap.to(outgoing, { yPercent: -100, autoAlpha: 0, duration: 0.6, ease: "power3.out" });
        gsap.to(incoming, { yPercent: 0, duration: 0.6, ease: "power3.out" });
        wordIndex = next;
      }
    };
    let gsapModule: typeof import("gsap").gsap | undefined;
    const initialize = () => {
      if (!pageLoaded || !inView || initialized) return;
      initialized = true;
      const schedule = window.requestIdleCallback ?? ((callback: IdleRequestCallback) => window.setTimeout(() => callback({ didTimeout: false, timeRemaining: () => 0 } as IdleDeadline), 1000));
      schedule(() => {
        if (currentGeneration !== generation) return;
        void import("gsap").then(async ({ gsap }) => {
          if (currentGeneration !== generation) return;
          gsapModule = gsap;
          const slidesNodes = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-slide]"));
          const images = slidesNodes.map((slide) => slide.querySelector("img")).filter((image) => image !== null);
          let ScrollTrigger: typeof import("gsap/ScrollTrigger")["ScrollTrigger"] | undefined;
          if (window.matchMedia?.("(min-width: 1024px)")?.matches ?? false) {
            ScrollTrigger = (await import("gsap/ScrollTrigger")).ScrollTrigger;
            gsap.registerPlugin(ScrollTrigger);
          }
          if (currentGeneration !== generation) return;
          context = gsap.context(() => {
            gsap.fromTo(".logo-skyline path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.06, ease: "power2.inOut" });
            if (images[0]) gsap.fromTo(images[0], { scale: 1 }, { scale: 1.025, duration: 6, repeat: -1, yoyo: true, ease: "none" });
            if (ScrollTrigger) {
              gsap.to(".hero-reel-frames", { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
              gsap.to(".hero-copy-panel", { yPercent: -6, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
            }
          }, hero);
          interval = window.setInterval(() => { if (gsapModule) tick(gsapModule); }, 100);
        }).catch(() => { initialized = false; });
      });
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) initialize(); });
    observer.observe(hero);
    const onLoad = () => { pageLoaded = true; initialize(); };
    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });
    const onVisibility = () => { if (!document.hidden) initialize(); };
    const onPointerEnter = () => { interactionPaused = true; };
    const onPointerLeave = () => { interactionPaused = false; };
    const onFocus = () => { interactionPaused = true; };
    const onBlur = (event: FocusEvent) => { if (!hero.contains(event.relatedTarget as Node | null)) interactionPaused = false; };
    document.addEventListener("visibilitychange", onVisibility);
    const copyPanel = hero.querySelector(".hero-copy-panel");
    copyPanel?.addEventListener("pointerenter", onPointerEnter);
    copyPanel?.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("focusin", onFocus);
    hero.addEventListener("focusout", onBlur);
    return () => {
      generation++;
      window.removeEventListener("load", onLoad);
      document.removeEventListener("visibilitychange", onVisibility);
      copyPanel?.removeEventListener("pointerenter", onPointerEnter);
      copyPanel?.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("focusin", onFocus);
      hero.removeEventListener("focusout", onBlur);
      observer.disconnect();
      if (interval !== undefined) window.clearInterval(interval);
      context?.revert();
    };
  }, []);
  return <div ref={root} className="hero-reel-motion" aria-hidden="true" data-slides={slides} />;
}
