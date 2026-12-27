import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { slugParams } from "@/lib/sanity/static-params";
import { nextProject } from "@/lib/project-navigation";
import { JsonLd } from "@/components/json-ld";
import { ContentImage } from "@/components/content-image";
import { PortableContent } from "@/components/portable-content";
import { ProjectGallery } from "@/components/site/project-gallery";
import { ProjectBrochure } from "@/components/site/project-brochure";
import { TitleBlock } from "@/components/site/title-block";
import { CtaBand } from "@/components/site/cta-band";
import { Section } from "@/components/site/section";
import { getAllProjectSlugs, getProjectBySlug, getProjectsByTypology, getSiteSettings } from "@/lib/sanity/fetch";
import { typologyLabels, hasSiteLocation } from "@/lib/content/labels";
import { projectJsonLd } from "@/lib/seo/jsonld";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return slugParams(await getAllProjectSlugs());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return routeMetadata({ path: `/work/project/${slug}`, seo: project.seo, fallback: { title: hasSiteLocation(project) ? `${project.title}, ${project.city}` : project.title, description: project.summary }, image: project.cover, type: "article" });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const [projects, settings] = await Promise.all([getProjectsByTypology(), getSiteSettings()]);
  const next = nextProject(projects, project._id);
  const location = [project.address, project.city, project.country].filter(Boolean).join(", ");
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  return (
    <main id="main">
      <JsonLd data={projectJsonLd(project)} />
      <article>
        <header className="tone-light px-5 py-10 md:py-14">
          <div className="mx-auto max-w-screen-xl">
            <nav aria-label="Breadcrumb" className="text-sm text-shadow"><Link href="/work" className="underline-offset-4 hover:underline">Work</Link><span aria-hidden> / </span><Link href={`/work/${project.typology}`} className="underline-offset-4 hover:underline">{typologyLabels[project.typology]}</Link></nav>
            <h1 className="mt-4 max-w-[16ch] text-[44px] leading-[1.02] md:text-[72px]">{project.title}</h1>
            <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-shadow">{project.brief || project.summary}</p>
          </div>
        </header>
        {project.cover && <div className="relative aspect-[4/3] w-full bg-limewash md:aspect-[16/9] md:max-h-[760px]"><ContentImage image={project.cover} fill preload sizes="100vw" quality={90} /></div>}

        <Section tone="light" ariaLabel="Project details and design approach" contentClassName="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5"><h2 className="mb-5 text-2xl">Project sheet</h2><TitleBlock project={project} />{hasSiteLocation(project) && <a href={directions} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-teak underline underline-offset-4"><MapPin aria-hidden size={16} />Get directions</a>}</div>
          <div className="md:col-span-6 md:col-start-7"><h2 className="text-2xl">Design approach</h2>{project.body?.length ? <div className="prose-b mt-5 max-w-[68ch] text-[18px] leading-[1.65] [&_p]:mb-5"><PortableContent value={project.body} /></div> : <p className="mt-5 max-w-[68ch] text-lg leading-relaxed">{project.summary}</p>}</div>
        </Section>

        {project.gallery?.length ? <Section tone="dark" ariaLabel="Project photographs"><ProjectGallery images={project.gallery} title={project.title} /></Section> : null}
        <Section tone="light" className="py-0"><ProjectBrochure brochure={project.brochure} /></Section>
      </article>

      {next && <Section tone="light" labelledBy="next-project-title" className="mt-12 md:mt-16"><h2 id="next-project-title" className="mb-5 text-sm text-shadow">Next project</h2><Link href={`/work/project/${next.slug}`} className="grid overflow-hidden border border-obsidian/20 focus-visible:outline-offset-4 md:grid-cols-2"><div className="relative aspect-[4/3] bg-limewash md:aspect-[16/8]">{next.cover && <ContentImage image={next.cover} fill sizes="(max-width: 768px) 100vw, 50vw" />}</div><div className="flex flex-col justify-center p-6 md:p-10"><p className="text-sm text-teak">{typologyLabels[next.typology]}</p><h3 className="mt-3 text-3xl md:text-4xl">{next.title}</h3><p className="mt-5 text-sm text-teak underline underline-offset-4">View project</p></div></Link></Section>}
      <div className="tone-light"><CtaBand title={settings.sectionTitles.projectCta} settings={settings} context={{ type: project.typology, project: project.slug, from: `/work/project/${project.slug}` }} /></div>
    </main>
  );
}
