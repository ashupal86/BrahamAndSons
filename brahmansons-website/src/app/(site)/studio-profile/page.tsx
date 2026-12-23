import type { Metadata } from "next";
import { ContentImage } from "@/components/content-image";
import { CtaBand } from "@/components/site/cta-band";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { ClientMarquee } from "@/components/site/client-marquee";
import { ProcessSteps } from "@/components/site/process-steps";
import { ProofStats } from "@/components/site/hero";
import { Testimonials } from "@/components/site/testimonials";
import { Values } from "@/components/site/values";
import { getSiteSettings, getTestimonials, getPageSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ path: "/studio-profile", page: await getPageSettings("studio-profile"), fallback: { title: "Studio", description: "Braham & Sons is an architecture and interior design studio in Greater Noida, led by founder Dhirendra Kumar Thakur." } });
}

export default async function StudioProfilePage() {
  const [settings, testimonials, page] = await Promise.all([getSiteSettings(), getTestimonials(), getPageSettings("studio-profile")]);
  const { founder } = settings;
  const base = settings.address.locality ?? settings.address.city;
  const visitArea = settings.areasServed?.find((area) => /delhi ncr/i.test(area)) ?? settings.address.region ?? settings.address.city;
  return (
    <main id="main">
      <PageHeader title={page?.heading || "The studio"} intro={page?.intro || settings.intro} />
      {founder && (
        <Section tone="light" labelledBy="founder-title" contentClassName="grid gap-10 md:grid-cols-12">
          {founder.photo && (
            <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
              <ContentImage image={founder.photo} fill preload sizes="(max-width: 768px) 100vw, 40vw" />
            </div>
          )}
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <h2 id="founder-title" className="text-4xl md:text-[56px]">{founder.name}</h2>
            <p className="mt-1 text-shadow">{founder.role}</p>
            <p className="mt-8 text-lg leading-relaxed md:text-xl">{founder.bio}</p>
          </div>
        </Section>
      )}
      {settings.stats?.length ? <ProofStats stats={settings.stats} /> : null}
      <Values tone="light" />
      <ClientMarquee clients={settings.clients ?? []} tone="dark" />
      <ProcessSteps title="How we work" tone="light" />
      <Testimonials testimonials={testimonials} tone="dark" />
      {settings.areasServed?.length ? (
        <Section tone="light" labelledBy="areas-title" className="mt-16">
          <h2 id="areas-title" className="text-3xl">Where we work</h2>
          <p className="mt-4 text-lg text-shadow">{settings.areasServed.join(", ")}.</p>
          <p className="mt-2 text-shadow">Based in {base}; site visits across {visitArea}.</p>
        </Section>
      ) : null}
      <div className="tone-light"><CtaBand title="Ready to walk your site?" settings={settings} context={{ from: "/studio-profile" }} /></div>
    </main>
  );
}
