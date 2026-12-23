import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { routeMetadata } from "@/lib/seo/metadata";
import { getPageSettings, getSiteSettings } from "@/lib/sanity/fetch";
import { CtaBand } from "@/components/site/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ path: "/work", page: await getPageSettings("work"), fallback: { title: "Selected work across Delhi NCR", description: "Homes, offices, cafés and restaurants designed and built by Braham & Sons across Delhi NCR." } });
}

export default async function WorkPage() {
  const [settings, page] = await Promise.all([getSiteSettings(), getPageSettings("work")]);
  return (
    <main id="main">
      <PageHeader title={page?.heading || "Selected work across Delhi NCR"} intro={page?.intro || "Homes, offices, cafés and commercial spaces designed and built by our studio."} />
      <Section tone="light"><ProjectList /></Section>
      <div className="tone-light"><CtaBand title="Planning a commercial or residential space?" settings={settings} context={{ from: "/work" }} /></div>
    </main>
  );
}
