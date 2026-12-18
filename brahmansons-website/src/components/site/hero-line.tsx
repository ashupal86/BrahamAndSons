"use client";

import { useEffect } from "react";
import { stagger, useAnimate, useReducedMotion } from "motion/react";

/**
 * Adapted from Aceternity's TextGenerateEffect: words resolve from a soft blur, once, on load.
 * Unlike the original it keeps a real <h1>, is fully visible in the server HTML (no opacity-0 flash
 * for crawlers or the LCP), and skips the effect for reduced-motion users.
 */
export function HeroLine({ id, text }: { id: string; text: string }) {
  const [scope, animate] = useAnimate<HTMLHeadingElement>();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    animate(
      "span",
      { opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"] },
      { duration: 0.6, delay: stagger(0.06), ease: "easeOut" },
    );
  }, [animate, reduce]);

  return (
    <h1 ref={scope} id={id} className="max-w-[18ch] text-[44px] leading-[1.02] md:text-[80px] lg:text-[96px]">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block">
          {word}&nbsp;
        </span>
      ))}
    </h1>
  );
}
