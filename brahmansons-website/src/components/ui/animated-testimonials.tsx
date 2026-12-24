"use client";

// Aceternity "Animated Testimonials" (@aceternity/animated-testimonials), adapted to the site:
// lucide icons, next/image, brand colours, labelled controls, reduced motion, and a stable
// per-card tilt (the original's Math.random() tilt breaks server rendering).
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

export type AnimatedTestimonial = {
  quote: string;
  name: string;
  designation?: string;
  src?: string;
  alt?: string;
  caption?: string;
};

const tilt = (index: number) => ((index * 7) % 21) - 10;

export const AnimatedTestimonials = ({ testimonials, autoplay = false }: { testimonials: AnimatedTestimonial[]; autoplay?: boolean }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;
  const handleNext = useCallback(() => setActive((prev) => (prev + 1) % count), [count]);
  const handlePrev = () => setActive((prev) => (prev - 1 + count) % count);
  const isActive = (index: number) => index === active;

  useEffect(() => {
    if (!autoplay || reduce || paused || count < 2) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [autoplay, reduce, paused, count, handleNext]);

  const current = testimonials[active];
  const hasPhotos = testimonials.some((item) => item.src);
  return (
    <div
      className={hasPhotos ? "grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-20" : "grid grid-cols-[6rem_1fr] items-start gap-6 md:grid-cols-[10rem_1fr] md:gap-12"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={hasPhotos ? "relative aspect-[4/3] w-full md:aspect-[5/4]" : "relative aspect-square w-full"} aria-hidden="true">
        <AnimatePresence>
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={`${testimonial.name}-${index}`}
              initial={reduce ? false : { opacity: 0, scale: 0.9, z: -100, rotate: tilt(index) }}
              animate={{
                opacity: isActive(index) ? 1 : 0.6,
                scale: isActive(index) ? 1 : 0.95,
                z: isActive(index) ? 0 : -100,
                rotate: isActive(index) || reduce ? 0 : tilt(index),
                zIndex: isActive(index) ? 40 : count + 2 - index,
                y: isActive(index) && !reduce ? [0, -40, 0] : 0,
              }}
              exit={{ opacity: 0, scale: 0.9, z: 100 }}
              transition={{ duration: reduce ? 0 : 0.4, ease: "easeInOut" }}
              className="absolute inset-0 origin-bottom overflow-hidden border border-current/20 bg-current/5"
            >
              {testimonial.src ? (
                <Image src={testimonial.src} alt="" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" draggable={false} />
              ) : (
                <span className="flex h-full items-center justify-center font-display text-5xl text-teak md:text-7xl">{testimonial.name.slice(0, 1)}</span>
              )}
              {testimonial.caption ? <figcaption className="absolute inset-x-0 bottom-0 bg-obsidian/75 px-4 py-2 text-sm text-makrana">{testimonial.caption}</figcaption> : null}
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex flex-col justify-between gap-8 py-2">
        <motion.blockquote
          key={active}
          initial={reduce ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2, ease: "easeInOut" }}
          aria-live="polite"
        >
          <p className="font-display text-2xl leading-snug md:text-3xl">
            {reduce
              ? `“${current.quote}”`
              : `“${current.quote}”`.split(" ").map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut", delay: 0.02 * index }}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
          </p>
          <footer className="mt-6">
            <cite className="block text-base not-italic">{current.name}</cite>
            {current.designation ? <span className="mt-1 block text-sm opacity-70">{current.designation}</span> : null}
          </footer>
        </motion.blockquote>
        {count > 1 ? (
          <div className="flex items-center gap-3">
            <button type="button" onClick={handlePrev} aria-label="Previous testimonial" className="group/button flex size-11 items-center justify-center border border-current/30 transition-colors hover:border-teak hover:text-teak">
              <ArrowLeft className="size-5 transition-transform duration-300 group-hover/button:-translate-x-0.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={handleNext} aria-label="Next testimonial" className="group/button flex size-11 items-center justify-center border border-current/30 transition-colors hover:border-teak hover:text-teak">
              <ArrowRight className="size-5 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
            </button>
            <span className="ml-2 text-sm opacity-70" aria-hidden="true">{active + 1} / {count}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};
