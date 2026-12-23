import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Hero } from "@/components/site/hero";
import { Section } from "@/components/site/section";
import { HOME_SECTION_TONES } from "@/lib/home-section-tones";
import { SectionHeading } from "@/components/site/section-heading";
import { ClientMarquee } from "@/components/site/client-marquee";
import { ScrollStory } from "@/components/site/scroll-story";
import { WorkIndex } from "@/components/site/work-index";
import { Testimonials } from "@/components/site/testimonials";
import { getPageSettings, getProjectsByTypology, getSiteSettings, getTestimonials } from "@/lib/sanity/fetch";
import { getHomeProjectSections } from "@/lib/home-content";
import { contactLinks } from "@/lib/contact-links";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const page = await getPageSettings("home");
  return routeMetadata({ path: "/", page, fallback: {} });
}

export default async function HomePage() {
  const [settings, projects, testimonials] = await Promise.all([getSiteSettings(), getProjectsByTypology(), getTestimonials()]);
  const { heroReel, story: storyProjects, work } = getHomeProjectSections(projects, settings.heroProject);
  const titles = settings.sectionTitles;
  const links = contactLinks(settings);
  return (
    <>
      <main id="main">
      <Hero settings={settings} slides={heroReel.map((project) => ({ image: project.cover!, title: project.title, slug: project.slug, typology: project.typology }))} />
      <ClientMarquee title={titles.clients} clients={settings.clients ?? []} tone={HOME_SECTION_TONES[1]} />
      <ScrollStory heading={settings.heroHeadline.join(" ")} beats={settings.story} projects={storyProjects} tone={HOME_SECTION_TONES[2]} />

      <Section tone={HOME_SECTION_TONES[3]} labelledBy="work-title" className="lg:pt-10 lg:pb-8">
        <SectionHeading id="work-title" title={titles.work} />
        <WorkIndex projects={work} />
      </Section>

      <Testimonials title={titles.testimonials} testimonials={testimonials} tone={HOME_SECTION_TONES[4]} />

      <Section id="enquiry" tone={HOME_SECTION_TONES[5]} labelledBy="home-enquiry-title" contentClassName="grid gap-8 md:grid-cols-[1.5fr_1fr]"><div><SectionHeading id="home-enquiry-title" title={titles.enquiry}/><div className="mt-6"><Suspense fallback={<div className="h-[520px]" aria-hidden />}><EnquiryForm sourcePath="/" /></Suspense></div><address className="space-y-5 border-t border-border pt-6 not-italic md:mt-2 md:border-t-0 md:border-l md:pl-8"><p><span className="block text-xs text-shadow">Phone</span><a href={links.phone}>{settings.phone}</a></p><p><span className="block text-xs text-shadow">WhatsApp</span><a className="text-teak underline" href={links.whatsapp}>Chat on WhatsApp</a></p><p><span className="block text-xs text-shadow">Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></p><p><span className="block text-xs text-shadow">Studio</span>{[settings.address.locality, settings.address.city].filter(Boolean).join(", ")}</p></address></div></Section>
      </main>
    </>
  );
}
