import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PortableContent } from "@/components/portable-content";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaBand } from "@/components/site/cta-band";
import { ProjectCard } from "@/components/site/project-card";
import { getPageSettings, getProjectsByTypology, getServices, getSiteSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
import { getServiceIllustration } from "@/components/graphics/illustrations";
import { contactHref } from "@/lib/contact-links";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ path: "/services", page: await getPageSettings("services"), fallback: { title: "Services", description: "Architecture, interiors and design-build services across Greater Noida and Delhi NCR." } });
}

export default async function ServicesPage() {
  const [services, projects, settings, page] = await Promise.all([getServices(), getProjectsByTypology(), getSiteSettings(), getPageSettings("services")]);
  return (
    <main id="main">
      <PageHeader title={page?.heading || "Services"} intro={page?.intro || "Architecture and interiors, coordinated from the first site visit through construction and handover across Delhi NCR."} />
      <nav aria-label="Services" className="container-page pb-10"><ul className="flex max-w-full gap-6 overflow-x-auto border-b border-obsidian/20 pb-4">{services.map((service) => <li key={service._id} className="shrink-0"><a href={`#${service.slug}`} className="text-sm text-teak underline-offset-4 hover:underline">{service.title}</a></li>)}</ul></nav>
      <Section tone="dark" contentClassName="divide-y divide-[var(--tone-border)]">
        {services.map((service, index) => (
          <section id={service.slug} key={service._id} className="grid scroll-mt-24 gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <div className="md:col-span-5"><p className="mb-3 text-sm text-teak">0{index + 1} / Service</p>{(() => { const Illustration = getServiceIllustration(service.slug); return Illustration ? <Illustration className="mb-4 h-24 w-24 text-teak md:h-36 md:w-36"/> : null; })()}<h2 className="max-w-[18ch] text-3xl leading-tight md:text-4xl">{service.title}</h2></div>
            <div className="md:col-span-6 md:col-start-7"><p className="text-lg leading-relaxed">{service.summary}</p>{service.body?.length ? <div className="prose-b mt-5 leading-relaxed [&_p]:mb-4"><PortableContent value={service.body} /></div> : null}{service.items?.length ? <div className="mt-6"><h3 className="text-sm font-medium tracking-wide text-shadow">What&apos;s included</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{service.items.map((item) => <li key={item} className="flex items-start gap-2"><Check aria-hidden size={16} className="mt-1 shrink-0 text-teak" />{item}</li>)}</ul></div> : null}<Link href={contactHref({ type: service.slug === "commercial-architecture" ? "office" : service.slug === "interior-design" ? "home" : undefined, from: `/services#${service.slug}` })} className="mt-6 inline-flex min-h-11 items-center text-teak underline underline-offset-4">Discuss this service</Link></div>
          </section>
        ))}
      </Section>
      <div className="tone-light"><ProcessSteps tone="light" /></div>
      {projects.length > 0 && <Section tone="dark" labelledBy="service-projects" className="mt-16 md:mt-24"><div className="mb-8 flex items-end justify-between gap-4"><h2 id="service-projects" className="text-3xl md:text-4xl">Related projects</h2><Link href="/work" className="shrink-0 text-sm text-teak underline underline-offset-4">All projects</Link></div><ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map((project) => <li key={project._id}><ProjectCard project={project} /></li>)}</ul></Section>}
      <div className="tone-light"><CtaBand title="Ready to walk your site?" settings={settings} context={{ from: "/services" }} /></div>
    </main>
  );
}
