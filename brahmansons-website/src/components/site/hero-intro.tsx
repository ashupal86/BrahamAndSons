"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroIntro({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !ref.current) return;
    const lines = ref.current.querySelectorAll("[data-hero-line]");
    gsap.fromTo(lines, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" });
  }, []);
  return <div ref={ref}>{children}</div>;
}
