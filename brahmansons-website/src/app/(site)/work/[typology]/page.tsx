import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectList, typologyLinks } from "@/components/project-list";
import type { Typology } from "@/lib/sanity/types";
import { routeMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() { return typologyLinks.filter(item => item.value).map(item => ({ typology: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ typology: string }> }): Promise<Metadata> {
  const { typology } = await params;
  const label = typologyLinks.find(item => item.slug === typology)?.title;
  return label ? routeMetadata({ title: `${label} projects`, description: `${label} architecture and interior projects by Braham & Sons.`, path: `/work/${typology}` }) : {};
}
export default async function TypologyPage({ params }: { params: Promise<{ typology: string }> }) {
  const { typology } = await params;
  const item = typologyLinks.find(link => link.slug === typology && link.value);
  if (!item) notFound();
  return <main id="main"><h1>{item.title} projects</h1><ProjectList typology={item.value as Typology} /></main>;
}
