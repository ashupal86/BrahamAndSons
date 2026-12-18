import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { PageHeader } from "@/components/site/page-header";
import { routeMetadata } from "@/lib/seo/metadata";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { CtaBand } from "@/components/site/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    title: "Selected work across Delhi NCR",
    description: "Homes, offices, cafés and restaurants designed and built by Braham & Sons across Delhi NCR.",
    path: "/work",
  });
}

export default async function WorkPage() {
  const settings = await getSiteSettings();
  return (
    <main id="main">
      <PageHeader title="Selected work across Delhi NCR" intro="Homes, offices, cafés and commercial spaces designed and built by our studio." />
      <div className="container-page">
        <ProjectList />
      </div>
      <div className="mt-16 md:mt-24"><CtaBand title="Planning a commercial or residential space?" settings={settings} /></div>
    </main>
  );
}
