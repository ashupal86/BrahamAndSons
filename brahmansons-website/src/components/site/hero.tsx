import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { buttonVariants } from "@/components/ui/button";
import type { Picture, SiteSettings } from "@/lib/sanity/types";
import { formatNumber } from "@/lib/content/labels";
import { cn } from "@/lib/utils";
import { HeroLine } from "./hero-line";

/** Direction B hero: one quiet full-bleed photograph, then the line set large on makrana below it. */
export function Hero({ settings, image }: { settings: SiteSettings; image?: Picture }) {
  const stats = settings.stats ?? [];
  return (
    <section aria-labelledby="hero-title">
      {image && (
        <div className="relative h-[62svh] min-h-[360px] w-full overflow-hidden bg-limewash md:h-[78svh]">
          <ContentImage image={image} fill preload sizes="100vw" />
        </div>
      )}
      <div className="container-page grid gap-10 pt-10 pb-16 md:grid-cols-12 md:pt-16 md:pb-24">
        <div className="md:col-span-9">
          <HeroLine id="hero-title" text="Commercial spaces and interiors, designed and built across India." />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants({ size: "xl" }))}>
              Request a consultation
            </Link>
            <Link href="/work" className={cn(buttonVariants({ variant: "outline", size: "xl" }), "bg-transparent")}>
              See the work
            </Link>
          </div>
        </div>
        {image?.caption && <p className="text-sm text-muted-foreground md:col-span-3 md:self-end">{image.caption}</p>}
      </div>
      {stats.length > 0 && (
        <div className="container-page">
          <dl className="grid grid-cols-2 border-t border-foreground md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-b border-border py-6 pr-4 md:border-b-0">
                <dd className="tabular font-display text-4xl whitespace-nowrap md:text-5xl">
                  {formatNumber(stat.value)}
                  {stat.unit && <span className="ml-1 text-xl text-muted-foreground md:text-3xl">{stat.unit}</span>}
                </dd>
                <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
