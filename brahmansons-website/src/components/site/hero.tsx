import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import type { Picture, SiteSettings } from "@/lib/sanity/types";
import { formatNumber } from "@/lib/content/labels";
import { DraftingGrid } from "@/components/graphics/drafting";

export function Hero({ settings, image }: { settings: SiteSettings; image?: Picture }) {
  const tel = `tel:${settings.phone.replace(/\s/g, "")}`;
  return <>
    <section aria-labelledby="hero-title" className="relative min-h-[560px] h-[calc(100svh-72px)] overflow-hidden max-md:h-auto max-md:min-h-0">
      {image && <div className="relative h-[45svh] md:absolute md:inset-0 md:h-auto"><ContentImage image={image} fill preload fetchPriority="high" sizes="(max-width: 767px) 100vw, 100vw"/></div>}
      <div className="container-page absolute inset-x-0 bottom-0 pb-12 pt-28 max-md:relative max-md:bg-obsidian max-md:px-6 max-md:py-6 md:pb-16">
        <div className="relative isolate overflow-hidden bg-obsidian p-8 text-makrana md:w-5/12 md:p-12"><DraftingGrid className="text-makrana opacity-40"/><div className="relative"><h1 id="hero-title" className="text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[.95]"><span data-hero-line className="block">Offices, cafés and</span>{" "}<span data-hero-line className="block">homes, designed and</span>{" "}<span data-hero-line className="block">built by one team.</span></h1><p className="mt-5 text-lg leading-relaxed text-stone">Design, civil work, joinery and handover across Delhi NCR — one contract, one timeline.</p><div className="mt-7 flex flex-wrap gap-3 max-md:grid"><Link href="/contact#enquiry" className="inline-flex min-h-[52px] items-center justify-center bg-makrana px-6 text-obsidian">Get a free quote</Link><a href={tel} className="inline-flex min-h-[52px] items-center justify-center border border-makrana px-6">Call {settings.phone}</a></div><p className="mt-3 text-[15px] text-stone">We call back within one working day.</p></div></div>
      </div><span aria-hidden className="absolute bottom-5 left-1/2 hidden h-10 w-px bg-makrana md:block"/>
    </section>
    <ProofStats stats={settings.stats ?? []}/>
  </>;
}

export function ProofStats({ stats }: { stats: NonNullable<SiteSettings["stats"]> }) {
  return <section aria-label="Studio at a glance" className="container-page py-8 md:py-12"><dl className="grid grid-cols-2 md:grid-cols-4">{stats.slice(0, 4).map((stat) => <div key={stat.label} className="border-b border-obsidian/15 py-4 first:border-r first:pr-4 even:pl-4 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-0"><dd className="whitespace-nowrap font-display text-4xl md:text-[56px]">{stat.value > 100_000 ? formatNumber(stat.value, true) : `${formatNumber(stat.value)}${stat.unit}`}</dd><dt className="mt-1 text-[15px] text-shadow">{stat.value > 100_000 ? "sq ft designed" : stat.value === 98 ? "would hire us again" : stat.value === 15 ? "cities" : "projects delivered"}</dt></div>)}</dl></section>;
}
