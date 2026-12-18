import Link from "next/link";
import { getProjectsByTypology } from "@/lib/sanity/fetch";
import type { Typology } from "@/lib/sanity/types";
import { typologyLabels } from "@/lib/content/labels";
import { ProjectCard } from "./site/project-card";
import { cn } from "@/lib/utils";

const types: { slug: string; title: string; value?: Typology }[] = [
  { slug: "", title: "All" },
  ...(Object.keys(typologyLabels) as Typology[]).map((value) => ({ slug: value, title: typologyLabels[value], value })),
];
export { types as typologyLinks };

/** Filters are real links (crawlable URLs), not client state. Empty types are hidden. */
export async function ProjectList({ typology }: { typology?: Typology }) {
  const [projects, all] = await Promise.all([getProjectsByTypology(typology), getProjectsByTypology()]);
  const present = new Set(all.map((p) => p.typology));
  const filters = types.filter((t) => !t.value || present.has(t.value));
  return (
    <>
      <nav aria-label="Filter projects by type" className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <ul className="flex gap-2 border-b border-border pb-4">
          {filters.map((item) => {
            const current = typology === item.value;
            return (
              <li key={item.title}>
                <Link
                  href={item.slug ? `/work/${item.slug}` : "/work"}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-full border px-4 text-sm whitespace-nowrap transition-colors",
                    current ? "border-obsidian bg-obsidian text-makrana" : "border-border hover:border-obsidian",
                  )}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {projects.length ? (
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project._id} className={cn(index % 3 === 0 && "md:col-span-2")}>
              <ProjectCard
                project={project}
                preload={index === 0}
                headingLevel="h2"
                aspect={index % 3 === 0 ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}
                sizes={index % 3 === 0 ? "(max-width: 768px) 100vw, 1320px" : "(max-width: 768px) 100vw, 650px"}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-muted-foreground">
          No projects of this type yet. <Link href="/work" className="text-teak underline underline-offset-4">See all work</Link>
        </p>
      )}
    </>
  );
}
