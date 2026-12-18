import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { slugParams } from "@/lib/sanity/static-params";
import { ContentImage } from "@/components/content-image";
import { JsonLd } from "@/components/json-ld";
import { PortableContent } from "@/components/portable-content";
import { getAllPostSlugs, getPostBySlug } from "@/lib/sanity/fetch";
import { postJsonLd } from "@/lib/seo/jsonld";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateStaticParams() { return slugParams(await getAllPostSlugs()); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };
  return routeMetadata({ title: post.seo?.title || post.title, description: post.seo?.description || post.excerpt, path: `/journal/${slug}`, image: post.cover, type: "article" });
}
export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = await getPostBySlug(slug); if (!post) notFound();
  return <main id="main" className="container-page pt-12 md:pt-20"><div className="prose-b"><JsonLd data={postJsonLd(post)} /><article><h1>{post.title}</h1><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(post.publishedAt))}</time>{post.cover && <figure><ContentImage image={post.cover} preload /></figure>}<p>{post.excerpt}</p><PortableContent value={post.body} /></article></div></main>;
}
