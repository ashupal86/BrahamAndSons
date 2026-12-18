import Link from "next/link";
import { getProjectsByTypology } from "@/lib/sanity/fetch";
import type { Typology } from "@/lib/sanity/types";
import { typologyLabels } from "@/lib/content/labels";
import { ProjectCard } from "./site/project-card";

export const types: { slug: string; title: string; value?: Typology }[] = [
  { slug: "", title: "All" },
  ...(Object.keys(typologyLabels) as Typology[]).map((value) => ({ slug: value, title: value === "commercial-building" ? "Commercial" : typologyLabels[value], value })),
];
export { types as typologyLinks };

/** Filters are real links (crawlable URLs), not client state. */
export async function ProjectList({ typology }: { typology?: Typology }) {
  const projects = await getProjectsByTypology(typology);
  return (
    <>
      <nav aria-label="Filter projects by type" className="-mx-4 max-w-full overflow-x-auto px-4 md:mx-0 md:px-0">
        <ul className="flex w-max min-w-full flex-nowrap gap-6 border-b border-obsidian/20 pb-4">
          {types.map((item) => {
            const current = typology === item.value;
            return (
              <li key={item.title}>
                <Link
                  href={item.slug ? `/work/${item.slug}` : "/work"}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex h-10 items-center border-b-2 px-1 text-sm whitespace-nowrap transition-colors ${current ? "border-teak text-teak" : "border-transparent hover:border-obsidian"}`}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {projects.length ? (
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project._id}>
              <ProjectCard
                project={project}
                preload={index === 0}
                headingLevel="h2"
                aspect="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-shadow">
          No projects in this category yet. <Link href="/work" className="text-teak underline underline-offset-4">See all projects</Link>
        </p>
      )}
    </>
  );
}
