import { ContentImage } from "@/components/content-image";
import type { HeroSlide } from "./hero";
import { HeroReelMotion } from "./hero-reel-motion";

export function HeroReel({ slides }: { slides: HeroSlide[] }) {
  return <div className="hero-reel relative md:absolute md:inset-0">
    <div className="hero-reel-frames relative h-[55svh] md:absolute md:inset-0 md:h-auto">
    {slides.map((slide, index) => <div className="hero-slide absolute inset-0" data-hero-slide={index} data-active={index === 0 ? "true" : undefined} aria-hidden={index ? true : undefined} key={slide.slug}>
      <ContentImage image={slide.image} fill preload={index === 0} fetchPriority={index === 0 ? "high" : undefined} sizes="100vw" className="hero-slide-image" />
    </div>)}
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-obsidian/90 via-obsidian/70 to-transparent md:block" />
    {slides.length > 0 && <HeroReelMotion slides={slides.length} />}
  </div>;
}
