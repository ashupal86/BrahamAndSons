import Link from "next/link";
import { Suspense } from "react";
import { ContentImage } from "@/components/content-image";
import { EnquiryForm } from "@/components/enquiry-form";
import { Hero } from "@/components/site/hero";
import { SectionHeading } from "@/components/site/section-heading";
import { ClientMarquee } from "@/components/site/client-marquee";
import { ScrollStory } from "@/components/site/scroll-story";
import { ProjectCard } from "@/components/site/project-card";
import { CtaBand } from "@/components/site/cta-band";
import { ProcessSteps } from "@/components/site/process-steps";
import { getProjectsByTypology, getServices, getSiteSettings, getTestimonials } from "@/lib/sanity/fetch";
import { getHomeProjectSections } from "@/lib/home-content";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return routeMetadata({ title: "Braham & Sons | Design. We build. We deliver.", description: "Commercial architecture, civil work and luxury interiors across Delhi NCR, delivered by one team.", path: "/" });
}

export default async function HomePage() {
  const [settings, projects, services, testimonials] = await Promise.all([getSiteSettings(), getProjectsByTypology(), getServices(), getTestimonials()]);
  const { hero: heroProject, story: storyProjects, work } = getHomeProjectSections(projects);
  return (
    <>
      <main id="main">
      <Hero settings={settings} image={heroProject?.cover} />
      <ClientMarquee clients={settings.clients ?? []} />
      <ScrollStory projects={storyProjects} />

      <section className="container-page border-t border-border py-12 md:py-20" aria-labelledby="work-title">
        <SectionHeading id="work-title" title="Selected work" />
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-12">{work.map((project, i) => <div key={project._id} className={work.length === 3 ? "sm:col-span-4" : i % 2 === 0 ? "sm:col-span-7" : "sm:col-span-5"}><ProjectCard project={project} /></div>)}</div>
        <Link href="/work" className="mt-8 inline-block text-teak underline underline-offset-4">See all projects <span aria-hidden>→</span></Link>
      </section>

      <CtaBand title="Have a site and a deadline?" settings={settings}/>

      <section className="container-page border-b border-border py-12 md:py-20" aria-labelledby="services-title"><SectionHeading id="services-title" title="Services"/><ul className="mt-7">{services.slice(0, 4).map((service) => <li key={service._id} className="grid gap-2 border-t border-border py-5 md:grid-cols-[1fr_1.5fr_auto] md:items-center"><h3 className="text-2xl">{service.title}</h3><p className="text-sm text-shadow">{service.summary}</p><Link href="/contact?type=site-visit#enquiry" className="text-sm text-teak underline underline-offset-4">Book a site visit</Link></li>)}</ul></section>

      <ProcessSteps />

      <section className="container-page grid gap-8 border-b border-border py-12 md:grid-cols-[minmax(220px,5fr)_7fr] md:items-center md:py-20" aria-labelledby="founder-title">
        {settings.founder?.photo && <div className="relative aspect-[4/5]"><ContentImage image={settings.founder.photo} fill sizes="(max-width: 767px) 100vw, 42vw" /></div>}
        <div><h2 id="founder-title" className="text-3xl md:text-4xl">{settings.founder?.name ?? "Braham & Sons"}</h2><p className="mt-1 text-sm text-shadow">{settings.founder?.role ?? "Design and build, Delhi NCR"}</p><p className="mt-5 max-w-2xl leading-relaxed">{settings.founder?.bio}</p></div>
      </section>

      <section className="container-page border-b border-border py-12 md:py-16" aria-labelledby="voices-title"><SectionHeading id="voices-title" title="Client perspectives"/><div className="mt-7 grid gap-6 md:grid-cols-3">{testimonials.slice(0, 3).map((item) => <figure key={item._id} className="border-t border-shadow pt-4"><blockquote className="font-display text-xl leading-relaxed">“{item.quote}”</blockquote><figcaption className="mt-4 text-[15px] text-shadow">— {item.name}{item.company && `, ${item.company}`}</figcaption></figure>)}</div></section>

      <section id="enquiry" className="bg-limewash py-12 md:py-16"><div className="container-page grid gap-8 md:grid-cols-[1.5fr_1fr]"><div><SectionHeading id="home-enquiry-title" title="Tell us about your space"/><div className="mt-6"><Suspense fallback={<div className="h-[520px]" aria-hidden />}><EnquiryForm /></Suspense></div></div><address className="space-y-5 border-t border-border pt-6 not-italic md:mt-2 md:border-t-0 md:border-l md:pl-8"><p><span className="block text-xs text-shadow">Phone</span><a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a></p><p><span className="block text-xs text-shadow">WhatsApp</span><a className="text-teak underline" href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`}>Chat on WhatsApp</a></p><p><span className="block text-xs text-shadow">Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></p><p><span className="block text-xs text-shadow">Studio</span>{settings.address.locality}, {settings.address.city}</p></address></div></section>
      </main>
    </>
  );
}
