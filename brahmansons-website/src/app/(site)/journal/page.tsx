import Link from "next/link";
import type { Metadata } from "next";
import { ContentImage } from "@/components/content-image";
import { getPosts } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateMetadata(): Promise<Metadata> { return routeMetadata({ title: "Journal", description: "Project stories and design notes from Braham & Sons.", path: "/journal" }); }
export default async function JournalPage() {
  const posts = await getPosts();
  return <main id="main"><h1>Journal</h1>{posts.length ? <ul>{posts.map(post => <li key={post._id}><article><h2><Link href={`/journal/${post.slug}`}>{post.title}</Link></h2>{post.cover && <Link href={`/journal/${post.slug}`}><ContentImage image={post.cover} sizes="(max-width: 768px) 100vw, 50vw" /></Link>}<p>{post.excerpt}</p><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(post.publishedAt))}</time></article></li>)}</ul> : <p>Journal entries will be added soon.</p>}</main>;
}
