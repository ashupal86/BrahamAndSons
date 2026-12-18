import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PortableContent } from "@/components/portable-content";
import { PageHeader } from "@/components/site/page-header";
import { ProcessSteps } from "@/components/site/process-steps";
import { CtaBand } from "@/components/site/cta-band";
import { ProjectCard } from "@/components/site/project-card";
import { getProjectsByTypology, getServices, getSiteSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
import { getServiceIllustration } from "@/components/graphics/illustrations";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ title: "Services", description: "Architecture, interiors and design-build services across Greater Noida and Delhi NCR.", path: "/services" });
}

export default async function ServicesPage() {
  const [services, projects, settings] = await Promise.all([getServices(), getProjectsByTypology(), getSiteSettings()]);
  return (
    <main id="main">
      <PageHeader title="Services" intro="Architecture and interiors, coordinated from the first site visit through construction and handover across Delhi NCR." />
      <nav aria-label="Services" className="container-page pb-10"><ul className="flex max-w-full gap-6 overflow-x-auto border-b border-obsidian/20 pb-4">{services.map((service) => <li key={service._id} className="shrink-0"><a href={`#${service.slug}`} className="text-sm text-teak underline-offset-4 hover:underline">{service.title}</a></li>)}</ul></nav>
      <div className="container-page divide-y divide-obsidian/20">
        {services.map((service, index) => (
          <section id={service.slug} key={service._id} className="grid scroll-mt-24 gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <div className="md:col-span-5"><p className="mb-3 text-sm text-teak">0{index + 1} / Service</p>{(() => { const Illustration = getServiceIllustration(service.slug); return Illustration ? <Illustration className="mb-4 h-24 w-24 text-teak md:h-36 md:w-36"/> : null; })()}<h2 className="max-w-[18ch] text-3xl leading-tight md:text-4xl">{service.title}</h2></div>
            <div className="md:col-span-6 md:col-start-7"><p className="text-lg leading-relaxed">{service.summary}</p>{service.body?.length ? <div className="prose-b mt-5 leading-relaxed [&_p]:mb-4"><PortableContent value={service.body} /></div> : null}{service.items?.length ? <div className="mt-6"><h3 className="text-sm font-medium tracking-wide text-shadow">What&apos;s included</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{service.items.map((item) => <li key={item} className="flex items-start gap-2"><Check aria-hidden size={16} className="mt-1 shrink-0 text-teak" />{item}</li>)}</ul></div> : null}<div className="mt-6 flex flex-wrap gap-x-6 gap-y-3"><Link href="/contact#enquiry" className="inline-flex min-h-11 items-center bg-obsidian px-5 text-sm text-makrana">Get a free quote</Link><Link href="/contact?type=site-visit#enquiry" className="inline-flex min-h-11 items-center border-b border-teak text-sm text-teak">Book a site visit</Link></div></div>
          </section>
        ))}
      </div>
      <div className="mt-16 md:mt-24"><ProcessSteps /></div>
      {projects.length > 0 && <section aria-labelledby="service-projects" className="container-page mt-16 md:mt-24"><div className="mb-8 flex items-end justify-between gap-4"><h2 id="service-projects" className="text-3xl md:text-4xl">Related projects</h2><Link href="/work" className="shrink-0 text-sm text-teak underline underline-offset-4">All projects</Link></div><ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map((project) => <li key={project._id}><ProjectCard project={project} /></li>)}</ul></section>}
      <div className="mt-16 md:mt-24"><CtaBand title="Ready to walk your site?" settings={settings} secondary="site-visit" /></div>
    </main>
  );
}
