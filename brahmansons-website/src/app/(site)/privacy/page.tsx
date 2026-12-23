import type { Metadata } from "next";
import { getPageSettings } from "@/lib/sanity/fetch";
import { PortableContent } from "@/components/portable-content";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateMetadata(): Promise<Metadata> { return routeMetadata({ path: "/privacy", page: await getPageSettings("privacy"), fallback: {} }); }
export default async function PrivacyPage() {
  const page = await getPageSettings("privacy");
  return <main id="main" className="tone-light container-page pt-12 md:pt-20"><div className="prose-b"><h1>{page?.heading}</h1><PortableContent value={page?.body} /></div></main>;
}
