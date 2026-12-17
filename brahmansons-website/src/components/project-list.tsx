import Link from "next/link";
import { getProjectsByTypology } from "@/lib/sanity/fetch";
import type { Typology } from "@/lib/sanity/types";
import { ContentImage } from "./content-image";

const types: { slug: string; title: string; value?: Typology }[] = [{ slug: "", title: "All" }, { slug: "home", title: "Homes", value: "home" }, { slug: "office", title: "Offices", value: "office" }, { slug: "hospitality", title: "Hospitality", value: "hospitality" }, { slug: "retail", title: "Retail", value: "retail" }, { slug: "commercial-building", title: "Commercial buildings", value: "commercial-building" }];
export { types as typologyLinks };
export async function ProjectList({ typology }: { typology?: Typology }) {
  const projects = await getProjectsByTypology(typology);
  return <>
    <nav aria-label="Filter projects by type"><ul>{types.map(item => <li key={item.title}><Link href={item.slug ? `/work/${item.slug}` : "/work"} aria-current={typology === item.value ? "page" : undefined}>{item.title}</Link></li>)}</ul></nav>
    {projects.length ? <ul>{projects.map((project, index) => <li key={project._id}><article><h2><Link href={`/work/project/${project.slug}`}>{project.title}</Link></h2>{project.cover && <Link href={`/work/project/${project.slug}`}><ContentImage image={project.cover} preload={index === 0} sizes="(max-width: 768px) 100vw, 50vw" /></Link>}<p>{project.summary}</p><p>{project.city} · {project.year}</p></article></li>)}</ul> : <p>Projects will be added soon.</p>}
  </>;
}
