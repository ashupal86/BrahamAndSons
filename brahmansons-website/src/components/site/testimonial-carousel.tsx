"use client";

// Photo-card testimonial carousel (layout after Aceternity's "Testimonials Photo Carousel").
// The active card widens and shows its quote over the photo; the others show name and company.
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { DimensionLine, DraftingGrid } from "@/components/graphics/drafting";

export type TestimonialCard = { id: string; quote: string; name: string; designation?: string; src?: string; caption?: string };

export function TestimonialCarousel({ titleId, title, items }: { titleId: string; title: string; items: TestimonialCard[] }) {
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const count = items.length;

  const show = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    cards.current[next]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div>
      <div className="container-page mb-8 flex items-end justify-between gap-6 md:mb-12">
        <div>
          <h2 id={titleId} className="text-3xl leading-tight md:text-[44px]">{title}</h2>
          <div className="mt-4"><DimensionLine /></div>
        </div>
        {count > 1 ? (
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => show(active - 1)} aria-label="Previous testimonial" className="flex size-11 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-teak hover:text-teak">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => show(active + 1)} aria-label="Next testimonial" className="flex size-11 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-teak hover:text-teak">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 md:scroll-px-8 md:px-[max(2rem,calc((100vw-1320px)/2+2rem))] pb-2 [scrollbar-width:none] md:gap-5">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <li
              key={item.id}
              ref={(node) => { cards.current[index] = node; }}
              tabIndex={0}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              aria-current={isActive ? "true" : undefined}
              className={`group relative h-[30rem] shrink-0 basis-[82vw] snap-center overflow-hidden rounded-2xl bg-obsidian text-makrana outline-offset-4 transition-[flex-basis] duration-500 ease-out motion-reduce:transition-none sm:basis-[22rem] md:h-[32rem] ${isActive ? "md:basis-[28rem]" : "md:basis-[16rem]"}`}
            >
              {item.src ? (
                <Image src={item.src} alt="" fill sizes="(max-width: 768px) 82vw, 28rem" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
              ) : (
                <div className="absolute inset-0" aria-hidden="true">
                  <DraftingGrid className="opacity-60" />
                  <span className="absolute left-6 top-6 font-display text-7xl text-teak">{item.name.slice(0, 1)}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" aria-hidden="true" />
              <figure className="absolute inset-x-0 bottom-0 p-6">
                <blockquote className={`font-display text-xl leading-snug transition-opacity duration-300 motion-reduce:transition-none md:text-2xl ${isActive ? "md:opacity-100" : "md:pointer-events-none md:absolute md:opacity-0"}`}>
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="block font-medium">{item.name}</span>
                  {item.designation ? <span className="block opacity-75">{item.designation}</span> : null}
                  {item.caption ? <span className="mt-1 block text-teak">{item.caption}</span> : null}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
