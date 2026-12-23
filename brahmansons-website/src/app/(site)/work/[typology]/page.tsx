import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectList, typologyLinks } from "@/components/project-list";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import type { Typology } from "@/lib/sanity/types";
import { routeMetadata } from "@/lib/seo/metadata";
import { getSiteSettings, getPageSettings } from "@/lib/sanity/fetch";
import { CtaBand } from "@/components/site/cta-band";

export function generateStaticParams() {
  return typologyLinks.filter((item) => item.value).map((item) => ({ typology: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ typology: string }> }): Promise<Metadata> {
  const { typology } = await params;
  const label = typologyLinks.find((item) => item.slug === typology)?.title;
  if (!label) return {};
  const route = `work-${typology}` as "work-office" | "work-home" | "work-hospitality" | "work-retail" | "work-commercial-building";
  return routeMetadata({ path: `/work/${typology}`, page: await getPageSettings(route), fallback: { title: label, description: `${label} designed and built by Braham & Sons in Delhi NCR.` } });
}

export default async function TypologyPage({ params }: { params: Promise<{ typology: string }> }) {
  const { typology } = await params;
  const item = typologyLinks.find((link) => link.slug === typology && link.value);
  if (!item) notFound();
  const route = `work-${typology}` as "work-office" | "work-home" | "work-hospitality" | "work-retail" | "work-commercial-building";
  const [settings, page] = await Promise.all([getSiteSettings(), getPageSettings(route)]);
  return (
    <main id="main">
      <PageHeader title={page?.heading || item.title} intro={page?.intro || `${item.title} designed and built across Delhi NCR.`} />
      <div className="container-page">
        <Section tone="light"><ProjectList typology={item.value as Typology} /></Section>
      </div>
      <div className="tone-light"><CtaBand title="Planning a commercial or residential space?" settings={settings} context={{ type: item.value }} /></div>
    </main>
  );
}
