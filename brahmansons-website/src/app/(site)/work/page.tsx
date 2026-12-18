import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { PageHeader } from "@/components/site/page-header";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    title: "Work",
    description: "Homes, offices, cafés and restaurants designed and built by Braham & Sons across Delhi NCR.",
    path: "/work",
  });
}

export default function WorkPage() {
  return (
    <main id="main">
      <PageHeader title="Work" intro="Homes, offices and restaurants across Delhi NCR, designed and built by our studio." />
      <div className="container-page">
        <ProjectList />
      </div>
    </main>
  );
}
