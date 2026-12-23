import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { getAllProjectSlugs, getProjectBySlug, getSiteSettings } from "@/lib/sanity/fetch";
import { SiteVisitPlan } from "@/components/graphics/illustrations";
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
const typeNames: Record<string, string> = { home: "home", office: "office", coworking: "coworking", hospitality: "café or restaurant", retail: "retail", "site-visit": "site visit", other: "space" };
async function ContactContent({ searchParams }: { searchParams: SearchParams }) {
  const [params, settings, slugs, page] = await Promise.all([searchParams, getSiteSettings(), getAllProjectSlugs(), getPageSettings("contact")]);
  const type = params.type && allowedTypes.includes(params.type) ? params.type : undefined;
  const projectSlug = params.project && slugs.some(({ slug }) => slug === params.project) ? params.project : undefined;
  const project = projectSlug ? await getProjectBySlug(projectSlug) : null;
  const sourcePath = params.from?.startsWith("/") && !params.from.startsWith("//") ? params.from.slice(0, 500) : "";
  const heading = project ? `Enquire about a space like ${project.title}` : type ? `Planning a new ${typeNames[type]}?` : page?.heading ?? settings.sectionTitles.enquiry;
  const links = contactLinks(settings);
  return (
    <main id="main">
      <PageHeader title={heading} intro={page?.intro} />
      <Section tone="light" labelledBy="enquiry-title" contentClassName="grid gap-12 pb-16 md:grid-cols-12 md:gap-16 md:pb-24">
        <section id="enquiry" aria-labelledby="enquiry-title" className="scroll-mt-24 md:col-span-7">
          <div className="mb-6 flex items-center gap-4"><SiteVisitPlan className="h-20 w-20 shrink-0 text-teak md:h-[120px] md:w-[120px]"/><h2 id="enquiry-title" className="text-2xl">Start an enquiry</h2></div>
          <EnquiryForm projectType={type} projectSlug={projectSlug} projectTitle={project?.title} sourcePath={sourcePath} />
          <p className="mt-4 text-sm text-shadow">Your details are used only to respond to this enquiry. See our <a href="/privacy" className="text-teak underline underline-offset-4">privacy policy</a>.</p>
        </section>
        <section aria-labelledby="contact-details" className="md:col-span-4 md:col-start-9">
          <h2 id="contact-details" className="text-2xl">Direct contact</h2>
          <ul className="mt-6 divide-y divide-obsidian/20 border-y border-obsidian/20">
            <li><a href={links.phone} className="flex items-start gap-3 underline-offset-4 hover:underline"><Phone aria-hidden size={18} className="mt-1 shrink-0 text-teak" /><span><span className="block text-sm text-shadow">Call</span><span>{settings.phone}</span></span></a></li>
            {settings.phoneAlt && <li><a href={`tel:${settings.phoneAlt.replace(/[^+\d]/g, "")}`} className="flex items-start gap-3 underline-offset-4 hover:underline"><Phone aria-hidden size={18} className="mt-1 shrink-0 text-teak" /><span><span className="block text-sm text-shadow">Call (alternate)</span><span>{settings.phoneAlt}</span></span></a></li>}
            <li><a href={links.email} className="flex items-start gap-3 underline-offset-4 hover:underline"><Mail aria-hidden size={18} className="mt-1 shrink-0 text-teak" /><span><span className="block text-sm text-shadow">Email</span><span className="break-all">{settings.email}</span></span></a></li>
            <li><a href={links.whatsapp} target="_blank" rel="noreferrer" className="flex items-start gap-3 underline-offset-4 hover:underline"><ArrowUpRight aria-hidden size={18} className="mt-1 shrink-0 text-teak" /><span><span className="block text-sm text-shadow">WhatsApp</span><span>Message our team</span></span></a></li>
            <li><a href={links.directions} target="_blank" rel="noreferrer" className="flex items-start gap-3 underline-offset-4 hover:underline"><MapPin aria-hidden size={18} className="mt-1 shrink-0 text-teak" /><span><span className="block text-sm text-shadow">Location</span><span>{settings.address.city}, {countryName(settings.address.country)}</span><span className="mt-1 block text-sm text-teak">Open in Google Maps</span></span></a></li>
          </ul>
          <p className="mt-6 text-sm text-shadow">Serving {settings.address.city} and projects across {settings.serviceRegion}.</p>
        </section>
      </Section>
    </main>
  );
}
