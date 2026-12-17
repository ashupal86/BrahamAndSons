import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { slugParams } from "@/lib/sanity/static-params";
import { JsonLd } from "@/components/json-ld";
import { ContentImage } from "@/components/content-image";
import { PortableContent } from "@/components/portable-content";
import { getAllProjectSlugs, getProjectBySlug, getProjectsByTypology } from "@/lib/sanity/fetch";
import { projectJsonLd } from "@/lib/seo/jsonld";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() { return slugParams(await getAllProjectSlugs()); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return routeMetadata({ title: project.seo?.title || project.title, description: project.seo?.description || project.summary, path: `/work/project/${slug}`, image: project.cover, type: "article" });
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = await getProjectBySlug(slug); if (!project) notFound();
  const related = (await getProjectsByTypology(project.typology)).filter(item => item._id !== project._id).slice(0, 3);
  return <main id="main"><JsonLd data={projectJsonLd(project)} /><article><header><h1>{project.title}</h1><dl><dt>Location</dt><dd>{project.city}</dd><dt>Project type</dt><dd>{project.typology.replaceAll("-", " ")}</dd>{project.areaSqft ? <><dt>Area</dt><dd>{new Intl.NumberFormat("en-IN").format(project.areaSqft)} sq ft</dd></> : null}<dt>Year</dt><dd>{project.year}</dd><dt>Scope</dt><dd>{project.scope.replaceAll("-", " ")}</dd></dl></header>{project.cover && <figure><ContentImage image={project.cover} preload /></figure>}{project.gallery?.length ? <section aria-label="Project photographs"><ul>{project.gallery.map((image, index) => <li key={`${image.asset._ref}-${index}`}><figure><ContentImage image={image} />{image.caption && <figcaption>{image.caption}</figcaption>}</figure></li>)}</ul></section> : null}<PortableContent value={project.body} /></article>{related.length ? <section aria-labelledby="related-title"><h2 id="related-title">Related projects</h2><ul>{related.map(item => <li key={item._id}><a href={`/work/project/${item.slug}`}>{item.title}</a></li>)}</ul></section> : null}</main>;
}
