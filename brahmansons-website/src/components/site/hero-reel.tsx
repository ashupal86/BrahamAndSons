import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { typologyLabels } from "@/lib/content/labels";
import type { HeroSlide } from "./hero";
import { HeroReelMotion } from "./hero-reel-motion";

export function HeroReel({ slides }: { slides: HeroSlide[] }) {
  return <div className="hero-reel relative md:absolute md:inset-0">
    <div className="hero-reel-frames relative h-[45svh] min-h-[280px] md:absolute md:inset-0 md:h-auto">
    {slides.map((slide, index) => <div className="hero-slide absolute inset-0" data-hero-slide={index} data-active={index === 0 ? "true" : undefined} aria-hidden={index ? true : undefined} key={slide.slug}>
      <Link href={`/work/project/${slide.slug}`} prefetch={false} className="absolute inset-0" tabIndex={index === 0 ? 0 : -1} aria-label={`View ${slide.title}`}><ContentImage image={slide.image} fill preload={index === 0} fetchPriority={index === 0 ? "high" : undefined} sizes="100vw" className="hero-slide-image" /></Link>
    </div>)}
    </div>
    {slides.length > 0 && <HeroReelMotion slides={slides.map(({ title, slug, typology }) => ({ title, slug, typology: typologyLabels[typology] }))} />}
  </div>;
}
