import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Hero } from "@/components/site/hero";
import { Section } from "@/components/site/section";
import { HOME_SECTION_TONES } from "@/lib/home-section-tones";
import { ContentImage } from "@/components/content-image";
import { SectionHeading } from "@/components/site/section-heading";
import { ClientMarquee } from "@/components/site/client-marquee";
import { ScrollStory } from "@/components/site/scroll-story";
import { WorkIndex } from "@/components/site/work-index";
import { ProcessSteps } from "@/components/site/process-steps";
import { Testimonials } from "@/components/site/testimonials";
import { Values } from "@/components/site/values";
import { getServiceIllustration } from "@/components/graphics/illustrations";
import { getPageSettings, getProjectsByTypology, getServices, getSiteSettings, getTestimonials } from "@/lib/sanity/fetch";
import { getHomeProjectSections } from "@/lib/home-content";
import { contactLinks } from "@/lib/contact-links";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const page = await getPageSettings("home");
  return routeMetadata({ path: "/", page, fallback: {} });
}

export default async function HomePage() {
  const [settings, projects, services, testimonials] = await Promise.all([getSiteSettings(), getProjectsByTypology(), getServices(), getTestimonials()]);
  const { heroReel, story: storyProjects, work } = getHomeProjectSections(projects, settings.heroProject);
  const titles = settings.sectionTitles;
  const links = contactLinks(settings);
  return (
    <>
      <main id="main">
      <Hero settings={settings} slides={heroReel.map((project) => ({ image: project.cover!, title: project.title, slug: project.slug, typology: project.typology }))} />
      <ClientMarquee title={titles.clients} clients={settings.clients ?? []} tone={HOME_SECTION_TONES[1]} />
      <ScrollStory heading={settings.heroHeadline.join(" ")} beats={settings.story} projects={storyProjects} tone={HOME_SECTION_TONES[2]} />

      <Section tone={HOME_SECTION_TONES[3]} labelledBy="work-title" >
        <SectionHeading id="work-title" title={titles.work} />
        <WorkIndex projects={work} />
      </Section>

      <Section tone={HOME_SECTION_TONES[4]} labelledBy="services-title"><SectionHeading id="services-title" title={titles.services}/><ul className="mt-7">{services.slice(0, 4).map((service) => <li key={service._id} className="grid gap-2 border-t border-border py-5 md:grid-cols-[72px_1fr_1.5fr] md:items-center">{(() => { const Illustration = getServiceIllustration(service.slug); return Illustration ? <Illustration className="h-12 w-12 text-teak md:h-[72px] md:w-[72px]"/> : <span aria-hidden className="hidden md:block"/>; })()}<div><h3 className="text-2xl">{service.title}</h3><p className="mt-1 text-sm text-shadow md:hidden">{service.summary}</p></div><p className="hidden text-sm text-shadow md:block">{service.summary}</p></li>)}</ul></Section>

      <ProcessSteps title={titles.process} steps={settings.process} tone={HOME_SECTION_TONES[5]} />
      <Values title={titles.values} values={settings.values} tone={HOME_SECTION_TONES[6]} />

      <Testimonials title={titles.testimonials} testimonials={testimonials} tone={HOME_SECTION_TONES[7]} />

      <Section tone={HOME_SECTION_TONES[8]} labelledBy="founder-title" contentClassName="grid gap-8 md:grid-cols-[minmax(220px,5fr)_7fr] md:items-center">
        {settings.founder?.photo && <div className="relative aspect-[4/5]"><ContentImage image={settings.founder.photo} fill sizes="(max-width: 767px) 100vw, 42vw" /></div>}
        <div><h2 id="founder-title" className="text-3xl md:text-4xl">{settings.founder?.name ?? settings.name}</h2>{settings.founder?.role && <p className="mt-1 text-sm text-shadow">{settings.founder.role}</p>}<p className="mt-5 max-w-2xl leading-relaxed">{settings.founder?.bio}</p></div>
      </Section>

      <Section id="enquiry" tone={HOME_SECTION_TONES[9]} labelledBy="home-enquiry-title" contentClassName="grid gap-8 md:grid-cols-[1.5fr_1fr]"><div><SectionHeading id="home-enquiry-title" title={titles.enquiry}/><div className="mt-6"><Suspense fallback={<div className="h-[520px]" aria-hidden />}><EnquiryForm sourcePath="/" /></Suspense></div><address className="space-y-5 border-t border-border pt-6 not-italic md:mt-2 md:border-t-0 md:border-l md:pl-8"><p><span className="block text-xs text-shadow">Phone</span><a href={links.phone}>{settings.phone}</a></p><p><span className="block text-xs text-shadow">WhatsApp</span><a className="text-teak underline" href={links.whatsapp}>Chat on WhatsApp</a></p><p><span className="block text-xs text-shadow">Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></p><p><span className="block text-xs text-shadow">Studio</span>{settings.address.locality}, {settings.address.city}</p></address></div></Section>
      </main>
    </>
  );
}
