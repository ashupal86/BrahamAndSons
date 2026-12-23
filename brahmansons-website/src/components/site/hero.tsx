import { Fragment } from "react";
import Link from "next/link";
import type { SiteSettings } from "@/lib/sanity/types";
import { DraftingGrid } from "@/components/graphics/drafting";
import { contactHref } from "@/lib/contact-links";
import { LogoSkyline } from "@/components/graphics/logo-skyline";
import { HeroPlan } from "./hero-plan";
import { HeroMotion } from "./hero-motion";
import { formatNumber } from "@/lib/content/labels";
import { Section } from "./section";

export function Hero({ settings }: { settings: SiteSettings }) {
  const names = settings.heroWords;
  const tel = `tel:${settings.phone.replace(/\s/g, "")}`;
  return <section aria-labelledby="hero-title" className="tone-dark">
    <div className="relative isolate overflow-hidden md:h-[calc(100svh-64px)] md:min-h-[600px]">
      <DraftingGrid className="-z-10 text-makrana opacity-40"/>
      <HeroMotion />
      <div className="container-page grid h-full items-center gap-10 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-10">
        <div className="hero-copy-panel min-w-0"><div className="max-w-[34rem]"><LogoSkyline className="text-makrana"/><h1 id="hero-title" className="mt-7 text-[clamp(2.5rem,5vw,4.25rem)] leading-[.95]">{settings.heroHeadline.map((line, index) => <Fragment key={line}>{index > 0 && " "}<span data-hero-line className="block">{line}</span></Fragment>)}</h1><p className="mt-5 text-lg leading-[1lh] text-teak-light md:text-xl"><span className="sr-only">{settings.heroLead} {names.join(", ").replace(/, ([^,]*)$/, " and $1")}.</span><span aria-hidden="true">{settings.heroLead} </span><span aria-hidden="true" className="hero-word-box relative inline-grid h-[1lh] overflow-hidden align-bottom">{names.map((name, index) => <span key={name} data-hero-word className="col-start-1 row-start-1 whitespace-nowrap" style={{ opacity: index === 0 ? 1 : 0 }}>{name}</span>)}</span></p><div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3"><Link href={contactHref({ from: "/" })} className="btn-primary min-h-[52px]">{settings.ctaLabel}</Link><a href={tel} className="underline underline-offset-4">or call {settings.phone}</a></div></div></div>
        <div className="hero-plan-wrap min-w-0 md:h-full md:max-h-[640px]"><HeroPlan /></div>
      </div><span aria-hidden className="absolute bottom-5 left-1/2 hidden h-10 w-px bg-makrana md:block"/>
    </div>
    <ProofStats stats={settings.stats ?? []}/>
  </section>;
}

export function ProofStats({ stats }: { stats: NonNullable<SiteSettings["stats"]> }) {
  return <Section tone="dark" ariaLabel="Studio at a glance"><dl className="grid grid-cols-2 md:grid-cols-4">{stats.slice(0, 4).map((stat) => <div key={stat.label} className="border-b border-[var(--tone-border)] py-4 first:border-r first:pr-4 even:pl-4 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-0"><dd className="whitespace-nowrap font-display text-4xl md:text-[56px]">{`${formatNumber(stat.value, true)}${stat.unit}`}</dd><dt className="mt-1 text-[15px] text-shadow">{stat.label}</dt></div>)}</dl></Section>;
}
