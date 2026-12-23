import Link from "next/link";
import type { Picture, SiteSettings, Typology } from "@/lib/sanity/types";
import { DraftingGrid } from "@/components/graphics/drafting";
import { contactHref } from "@/lib/contact-links";
import { LogoSkyline } from "@/components/graphics/logo-skyline";
import { HeroReel } from "./hero-reel";
import { formatNumber } from "@/lib/content/labels";
import { Section } from "./section";

export type HeroSlide = { image: Picture; title: string; slug: string; typology: Typology };

export function Hero({ settings, slides, names }: { settings: SiteSettings; slides: HeroSlide[]; names: string[] }) {
  const tel = `tel:${settings.phone.replace(/\s/g, "")}`;
  return <section aria-labelledby="hero-title" className="tone-dark">
    <div className="relative min-h-[560px] h-[calc(100svh-64px)] overflow-hidden max-md:h-auto max-md:min-h-0">
      <HeroReel slides={slides} />
      <div className="container-page relative z-10 flex h-full items-center max-md:h-auto max-md:px-0">
        <div className="hero-copy-panel tone-dark relative isolate flex min-w-0 w-full flex-col justify-center overflow-hidden p-6 sm:p-8 md:bg-transparent md:p-0"><DraftingGrid className="text-makrana opacity-40"/><div className="relative max-w-[34rem]"><LogoSkyline className="text-makrana"/><h1 id="hero-title" className="mt-7 text-[clamp(2.5rem,5vw,4.25rem)] leading-[.95]"><span data-hero-line className="block">We design.</span>{" "}<span data-hero-line className="block">We build.</span>{" "}<span data-hero-line className="block">We deliver.</span></h1><p className="mt-5 text-lg leading-[1lh] text-teak-light md:text-xl"><span className="sr-only">Interiors for {names.join(", ").replace(/, ([^,]*)$/, " and $1")}.</span><span aria-hidden="true">Interiors for </span><span aria-hidden="true" className="hero-word-box relative inline-grid h-[1lh] overflow-hidden align-bottom">{names.map((name, index) => <span key={name} data-hero-word className="col-start-1 row-start-1 whitespace-nowrap" style={{ opacity: index === 0 ? 1 : 0 }}>{name}</span>)}</span></p><div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3"><Link href={contactHref({ from: "/" })} className="btn-primary min-h-[52px]">Get a free quote</Link><a href={tel} className="underline underline-offset-4">or call {settings.phone}</a></div></div></div>
      </div><span aria-hidden className="absolute bottom-5 left-1/2 hidden h-10 w-px bg-makrana md:block"/>
    </div>
    <ProofStats stats={settings.stats ?? []}/>
  </section>;
}

export function ProofStats({ stats }: { stats: NonNullable<SiteSettings["stats"]> }) {
  return <Section tone="dark" ariaLabel="Studio at a glance"><dl className="grid grid-cols-2 md:grid-cols-4">{stats.slice(0, 4).map((stat) => <div key={stat.label} className="border-b border-[var(--tone-border)] py-4 first:border-r first:pr-4 even:pl-4 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-0"><dd className="whitespace-nowrap font-display text-4xl md:text-[56px]">{stat.value > 100_000 ? formatNumber(stat.value, true) : `${formatNumber(stat.value)}${stat.unit}`}</dd><dt className="mt-1 text-[15px] text-shadow">{stat.value > 100_000 ? "sq ft designed" : stat.value === 98 ? "would hire us again" : stat.value === 15 ? "cities" : "projects delivered"}</dt></div>)}</dl></Section>;
}
