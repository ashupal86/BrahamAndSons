import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactBlock } from "@/components/site/contact-block";
import { getAllProjectSlugs, getProjectBySlug, getSiteSettings } from "@/lib/sanity/fetch";
import { getPageSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ path: "/contact", page: await getPageSettings("contact"), fallback: {} });
}

type Params = { type?: string; project?: string; from?: string };
type SearchParams = Promise<Params>;

export default function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  // The fallback is the default page (no query), so it is in the prerendered shell and paints at once;
  // links with ?type= / ?project= then stream in their tailored heading.
  return <Suspense fallback={<ContactContent />}><ContactContent searchParams={searchParams} /></Suspense>;
}

const allowedTypes = ["home", "office", "coworking", "hospitality", "retail", "site-visit", "other"];
const typeNames: Record<string, string> = { home: "residential space", office: "office", coworking: "coworking", hospitality: "café or restaurant", retail: "institutional space", "site-visit": "site visit", other: "space" };

async function ContactContent({ searchParams }: { searchParams?: SearchParams }) {
  const [params, settings, slugs, page] = await Promise.all([searchParams ?? ({} as Params), getSiteSettings(), getAllProjectSlugs(), getPageSettings("contact")]);
  const type = params.type && allowedTypes.includes(params.type) ? params.type : undefined;
  const projectSlug = params.project && slugs.some(({ slug }) => slug === params.project) ? params.project : undefined;
  const project = projectSlug ? await getProjectBySlug(projectSlug) : null;
  const sourcePath = params.from?.startsWith("/") && !params.from.startsWith("//") ? params.from.slice(0, 500) : "";
  const heading = project ? `Enquire about a space like ${project.title}` : type ? `Planning a new ${typeNames[type]}?` : page?.heading ?? settings.sectionTitles.enquiry;
  return (
    <main id="main" className="md:min-h-[calc(100svh-56px)]">
      <ContactBlock settings={settings} heading={heading} intro={page?.intro} headingLevel={1} form={{ projectType: type, projectSlug, projectTitle: project?.title, sourcePath }} />
    </main>
  );
}
