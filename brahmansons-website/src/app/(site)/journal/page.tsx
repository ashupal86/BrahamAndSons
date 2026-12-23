import Link from "next/link";
import type { Metadata } from "next";
import { ContentImage } from "@/components/content-image";
import { CtaBand } from "@/components/site/cta-band";
import { PageHeader } from "@/components/site/page-header";
import { ProjectCard } from "@/components/site/project-card";
import { getFeaturedProjects, getPosts, getSiteSettings, getPageSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
import { journalRobots } from "@/lib/seo/journal-metadata";
import { DraftingTable } from "@/components/graphics/illustrations";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" });

export async function generateMetadata(): Promise<Metadata> {
  const [metadata, posts] = await Promise.all([
    routeMetadata({ path: "/journal", page: await getPageSettings("journal"), fallback: { title: "Journal", description: "Project stories and design notes from Braham & Sons." } }),
    getPosts(),
  ]);
  const robots = journalRobots(posts.length);
  return robots ? { ...metadata, robots } : metadata;
}

export default async function JournalPage() {
  const [posts, page] = await Promise.all([getPosts(), getPageSettings("journal")]);
  if (posts.length) {
    return (
      <main id="main">
        <PageHeader title={page?.heading || "Journal"} intro={page?.intro || "Project stories, materials and the decisions behind our spaces."} />
        <div className="container-page">
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post._id}>
                <article>
                  <Link href={`/journal/${post.slug}`} className="group block">
                    {post.cover && (
                      <div className="relative aspect-[4/3] overflow-hidden bg-limewash">
                        <ContentImage image={post.cover} fill sizes="(max-width: 768px) 100vw, 33vw" />
                      </div>
                    )}
                    <h2 className="mt-4 text-2xl group-hover:text-teak">{post.title}</h2>
                  </Link>
                  <p className="mt-2 text-shadow">{post.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-obsidian/20 pt-2 text-sm text-shadow">
                    <time dateTime={post.publishedAt}>{date.format(new Date(post.publishedAt))}</time>
                    {post.readingTime && <span>{post.readingTime}</span>}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  const [projects, settings] = await Promise.all([getFeaturedProjects(), getSiteSettings()]);
  return (
    <main id="main">
      <PageHeader title={page?.heading || "Journal"} intro={page?.intro || "Project stories, materials and the decisions behind our spaces."} />
      <section aria-labelledby="stories-coming-title" className="tone-light container-page">
        <DraftingTable className="mb-8 h-40 w-40 text-teak"/>
        <h2 id="stories-coming-title" className="text-3xl md:text-4xl">Stories are on the way</h2>
        <p className="mt-3 text-shadow">Meanwhile, see how our projects came together.</p>
        <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project._id} project={project} />)}
        </div>
        <Link href="/work" className="mt-8 inline-block text-teak underline underline-offset-4">See all projects</Link>
      </section>
      <div className="tone-light"><CtaBand title="Have a site and a deadline?" settings={settings} context={{ from: "/journal" }} /></div>
    </main>
  );
}
