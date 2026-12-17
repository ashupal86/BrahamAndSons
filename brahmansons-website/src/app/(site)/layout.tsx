import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { urlFor } from "@/lib/sanity/image";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings?.defaultSeo?.title || settings?.name || "Braham & Sons";
  const description = settings?.defaultSeo?.description || settings?.tagline || "Commercial architecture and luxury interiors in Greater Noida and Delhi NCR.";
  return { metadataBase: new URL(siteUrl), title: { default: title, template: "%s | Braham & Sons" }, description, openGraph: { title, description, url: "/", type: "website", ...(settings?.defaultSeo?.ogImage ? { images: [{ url: urlFor(settings.defaultSeo.ogImage.asset).width(1200).url(), alt: settings.defaultSeo.ogImage.alt }] } : {}) } };
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body><SiteShell>{children}</SiteShell></body></html>;
}
