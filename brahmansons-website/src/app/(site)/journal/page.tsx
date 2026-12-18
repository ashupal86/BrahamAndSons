import Link from "next/link";
import type { Metadata } from "next";
import { ContentImage } from "@/components/content-image";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageHeader } from "@/components/site/page-header";
import { getPosts } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" });

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({ title: "Journal", description: "Project stories and design notes from Braham & Sons.", path: "/journal" });
}

export default async function JournalPage() {
  const posts = await getPosts();
  return (
    <main id="main">
      <PageHeader title="Journal" intro="Project stories, materials and the decisions behind our spaces." />
      <div className="container-page">
        {posts.length ? (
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
                  <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
                  <time dateTime={post.publishedAt} className="mt-2 block text-sm text-muted-foreground">
                    {date.format(new Date(post.publishedAt))}
                  </time>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-10 border-t border-foreground pt-10 md:grid-cols-12">
            <p className="font-display text-3xl leading-snug md:col-span-6">
              The first stories are being written. Subscribe and we&apos;ll send them to you.
            </p>
            <div className="md:col-span-5 md:col-start-8">
              <NewsletterForm />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
