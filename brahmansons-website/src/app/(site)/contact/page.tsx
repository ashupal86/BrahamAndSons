import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { DraftingGrid } from "@/components/graphics/drafting";
import { EnquiryForm } from "@/components/enquiry-form";
import { getAllProjectSlugs, getFeaturedProjects, getProjectBySlug, getSiteSettings } from "@/lib/sanity/fetch";
import { contactLinks } from "@/lib/contact-links";
import { getPageSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ path: "/contact", page: await getPageSettings("contact"), fallback: {} });
}

const countryName = (code: string) => new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;

type SearchParams = Promise<{ type?: string; project?: string; from?: string }>;

export default function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<main id="main" className="container-page min-h-[60vh] py-16"><p>Loading enquiry form…</p></main>}><ContactContent searchParams={searchParams} /></Suspense>;
}

const allowedTypes = ["home", "office", "coworking", "hospitality", "retail", "site-visit", "other"];
const typeNames: Record<string, string> = { home: "residential space", office: "office", coworking: "coworking", hospitality: "café or restaurant", retail: "institutional space", "site-visit": "site visit", other: "space" };
const nextSteps = ["We call you back within one working day.", "We visit the site and take measurements.", "You get drawings, a fixed scope and a quote."];

async function ContactContent({ searchParams }: { searchParams: SearchParams }) {
  const [params, settings, slugs, page, featured] = await Promise.all([searchParams, getSiteSettings(), getAllProjectSlugs(), getPageSettings("contact"), getFeaturedProjects()]);
  const type = params.type && allowedTypes.includes(params.type) ? params.type : undefined;
  const projectSlug = params.project && slugs.some(({ slug }) => slug === params.project) ? params.project : undefined;
  const project = projectSlug ? await getProjectBySlug(projectSlug) : null;
  const sourcePath = params.from?.startsWith("/") && !params.from.startsWith("//") ? params.from.slice(0, 500) : "";
  const heading = project ? `Enquire about a space like ${project.title}` : type ? `Planning a new ${typeNames[type]}?` : page?.heading ?? settings.sectionTitles.enquiry;
  const photo = project?.cover ?? featured.find((item) => item.cover)?.cover;
  const links = contactLinks(settings);
  const action = "flex min-h-[52px] items-center gap-3 border border-makrana/25 px-4 py-3 transition-colors hover:border-makrana hover:bg-makrana/5";
  const altPhone = settings.phoneAlt ? `tel:${settings.phoneAlt.replace(/[^+\d]/g, "")}` : undefined;
  return (
    <main id="main" className="grid md:min-h-[calc(100svh-56px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-[auto_1fr]">
      <div aria-hidden className="tone-dark relative isolate hidden overflow-hidden bg-obsidian md:col-start-1 md:row-span-2 md:row-start-1 md:block">
        {photo && <ContentImage image={photo} fill preload sizes="42vw" className="opacity-25" />}
        <DraftingGrid className="text-makrana opacity-30" />
      </div>
      <section aria-labelledby="contact-title" className="tone-dark relative bg-obsidian px-6 pt-12 pb-10 text-makrana sm:px-10 md:col-start-1 md:row-start-1 md:bg-transparent md:px-12 md:pt-16 lg:px-16">
        <h1 id="contact-title" className="max-w-[14ch] text-4xl leading-[1.05] md:text-5xl lg:text-6xl">{heading}</h1>
        {page?.intro && <p className="mt-5 max-w-[42ch] text-makrana/75">{page.intro}</p>}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
          <li><a href={links.phone} className={action}><Phone aria-hidden size={18} className="shrink-0 text-teak-light" /><span><span className="block text-xs text-makrana/60">Call</span>{settings.phone}</span></a></li>
          <li><a href={links.whatsapp} target="_blank" rel="noreferrer" className={action}><MessageCircle aria-hidden size={18} className="shrink-0 text-teak-light" /><span><span className="block text-xs text-makrana/60">WhatsApp</span>Message our team</span></a></li>
        </ul>
      </section>
      <section id="enquiry" aria-labelledby="enquiry-title" className="tone-light scroll-mt-24 px-6 py-12 sm:px-10 md:col-start-2 md:row-span-2 md:row-start-1 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-xl">
          <h2 id="enquiry-title" className="text-3xl">Start an enquiry</h2>
          <p className="mt-2 text-shadow">Four short questions. It takes under a minute.</p>
          <div className="mt-8"><EnquiryForm projectType={type} projectSlug={projectSlug} projectTitle={project?.title} sourcePath={sourcePath} showTalkLine={false} /></div>
          <p className="mt-6 text-sm text-shadow">Your details are used only to respond to this enquiry. See our <a href="/privacy" className="text-teak underline underline-offset-4">privacy policy</a>.</p>
        </div>
      </section>
      <section aria-labelledby="next-title" className="tone-dark relative flex flex-col gap-8 bg-obsidian px-6 py-12 text-makrana sm:px-10 md:col-start-1 md:row-start-2 md:justify-end md:bg-transparent md:px-12 md:pt-0 md:pb-16 lg:px-16">
        <div className="grid gap-8 border-t border-makrana/20 pt-8 lg:grid-cols-2">
          <div>
            <h2 id="next-title" className="text-xl">What happens next</h2>
            <ol className="mt-4 space-y-3 text-sm text-makrana/80">{nextSteps.map((step, index) => <li key={step} className="flex gap-3"><span aria-hidden className="font-display text-teak-light">{index + 1}</span>{step}</li>)}</ol>
          </div>
          <ul className="space-y-4 text-sm">
            {altPhone && <li><a href={altPhone} className="flex items-start gap-3 underline-offset-4 hover:underline"><Phone aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Also call</span>{settings.phoneAlt}</span></a></li>}
            <li><a href={links.email} className="flex items-start gap-3 underline-offset-4 hover:underline"><Mail aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Email</span>{settings.email}</span></a></li>
            <li><a href={links.directions} target="_blank" rel="noreferrer" className="flex items-start gap-3 underline-offset-4 hover:underline"><MapPin aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Studio, open in Maps</span>{settings.address.locality ? `${settings.address.locality}, ` : ""}{settings.address.city}, {countryName(settings.address.country)}</span></a></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
