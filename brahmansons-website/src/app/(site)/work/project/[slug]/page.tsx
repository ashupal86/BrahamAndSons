import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { slugParams } from "@/lib/sanity/static-params";
import { JsonLd } from "@/components/json-ld";
import { ContentImage } from "@/components/content-image";
import { PortableContent } from "@/components/portable-content";
import { ProjectCard } from "@/components/site/project-card";
import { ProjectGallery } from "@/components/site/project-gallery";
import { SectionHeading } from "@/components/site/section-heading";
import { TitleBlock } from "@/components/site/title-block";
import { buttonVariants } from "@/components/ui/button";
import { getAllProjectSlugs, getProjectBySlug, getProjectsByTypology } from "@/lib/sanity/fetch";
import { typologyLabels } from "@/lib/content/labels";
import { projectJsonLd } from "@/lib/seo/jsonld";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return slugParams(await getAllProjectSlugs());
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return routeMetadata({
    title: project.seo?.title || `${project.title}, ${project.city}`,
    description: project.seo?.description || project.summary,
    path: `/work/project/${slug}`,
    image: project.cover,
    type: "article",
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const related = (await getProjectsByTypology()).filter((item) => item._id !== project._id).slice(0, 2);

  return (
    <main id="main">
      <JsonLd data={projectJsonLd(project)} />
      <article>
        {project.cover && (
          <div className="relative h-[70svh] min-h-[360px] w-full bg-limewash md:h-[86svh]">
            <ContentImage image={project.cover} fill preload sizes="100vw" />
          </div>
        )}
        <header className="container-page grid gap-10 py-12 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link href="/work" className="hover:text-foreground">Work</Link>
              <span aria-hidden> / </span>
              <Link href={`/work/${project.typology}`} className="hover:text-foreground">{typologyLabels[project.typology]}</Link>
            </nav>
            <h1 className="mt-4 text-5xl leading-[1.02] md:text-[80px]">{project.title}</h1>
            <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">{project.summary}</p>
          </div>
          <TitleBlock project={project} className="self-end md:col-span-4 md:col-start-9" />
        </header>

        {project.body?.length ? (
          <div className="container-page">
            <div className="prose-b max-w-[68ch] text-[18px] leading-[1.6] md:ml-[calc(100%/12)] [&_p]:mb-5">
              <PortableContent value={project.body} />
            </div>
          </div>
        ) : null}

        {project.gallery?.length ? (
          <section aria-label="Project photographs" className="container-page mt-12">
            <ProjectGallery images={project.gallery} title={project.title} />
          </section>
        ) : null}
      </article>

      <section aria-labelledby="cta-title" className="container-page mt-24 md:mt-32">
        <div className="flex flex-col items-start justify-between gap-6 border-y border-border py-10 md:flex-row md:items-center">
          <h2 id="cta-title" className="max-w-[24ch] text-3xl md:text-4xl">Planning a space like this?</h2>
          <Link href="/contact" className={buttonVariants({ size: "xl" })}>Request a consultation</Link>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="next-title" className="container-page mt-24">
          <SectionHeading id="next-title" title="More work" link={{ href: "/work", label: "All work" }} />
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((p) => (
              <li key={p._id}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
