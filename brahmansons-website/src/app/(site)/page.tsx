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
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const page = await getPageSettings("home");
  return routeMetadata({ path: "/", page, fallback: {} });
}

export default async function HomePage() {
  const [settings, projects, testimonials] = await Promise.all([getSiteSettings(), getProjectsByTypology(), getTestimonials()]);
  const { heroReel, story: storyProjects, work } = getHomeProjectSections(projects, settings.heroProject);
  const titles = settings.sectionTitles;
  return (
    <>
      <main id="main">
      <Hero settings={settings} slides={heroReel.map((project) => ({ image: project.cover!, title: project.title, slug: project.slug, typology: project.typology }))} />
      <ClientMarquee title={titles.clients} clients={settings.clients ?? []} tone={HOME_SECTION_TONES[1]} />
      <ScrollStory heading="From first sketch to handover" beats={settings.story} projects={storyProjects} tone={HOME_SECTION_TONES[2]} />

      <Section tone={HOME_SECTION_TONES[3]} labelledBy="work-title" className="lg:pt-10 lg:pb-8">
        <SectionHeading id="work-title" title={titles.work} />
        <WorkIndex projects={work} />
      </Section>

      <Testimonials title={titles.testimonials} testimonials={testimonials} tone={HOME_SECTION_TONES[4]} />

      <Section id="enquiry" tone={HOME_SECTION_TONES[5]} labelledBy="home-enquiry-title" contentClassName="max-w-2xl"><div><SectionHeading id="home-enquiry-title" title={titles.enquiry}/><div className="mt-6"><Suspense fallback={<div className="h-[520px]" aria-hidden />}><EnquiryForm sourcePath="/" /></Suspense></div></div></Section>
      </main>
    </>
  );
}
