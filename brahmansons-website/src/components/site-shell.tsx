import Link from "next/link";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { JsonLd } from "./json-ld";
import { businessJsonLd } from "@/lib/seo/jsonld";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return <>
    <a href="#main">Skip to main content</a>
    <header><p><Link href="/">Braham &amp; Sons</Link></p><nav aria-label="Main navigation"><ul><li><Link href="/work">Work</Link></li><li><Link href="/services">Services</Link></li><li><Link href="/journal">Journal</Link></li><li><Link href="/contact">Contact</Link></li></ul></nav></header>
    {settings && <JsonLd data={businessJsonLd(settings)} />}
    {children}
    <footer><p>{settings?.name ?? "Braham & Sons"}</p><p><Link href="/privacy">Privacy</Link></p></footer>
  </>;
}
