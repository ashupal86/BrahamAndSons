import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { absoluteImageUrl } from "@/lib/sanity/image";
import type { PageSettings, Picture, Seo } from "@/lib/sanity/types";

export async function routeMetadata({ path, fallback, seo, page, image, type = "website", noIndex = false }: { path: string; fallback: { title?: string; description?: string }; seo?: Seo; page?: PageSettings; image?: Picture; type?: "website" | "article"; noIndex?: boolean }): Promise<Metadata> {
  const settings = await getSiteSettings();
  const fullTitle = seo?.title ?? page?.seo?.title ?? fallback.title ?? settings.defaultSeo?.title ?? settings.name;
  const template = settings.titleTemplate || "%s | Braham & Sons";
  const templateToken = template.indexOf("%s");
  const suffix = templateToken < 0 ? "" : template.slice(templateToken + 2).trimStart();
  const title = suffix && fullTitle.endsWith(suffix) ? fullTitle.slice(0, -suffix.length).trimEnd() : fullTitle;
  const description = seo?.description ?? page?.seo?.description ?? fallback.description ?? settings.defaultSeo?.description ?? settings.tagline ?? "";
  const socialImage = seo?.ogImage ?? page?.seo?.ogImage ?? image ?? settings.defaultSeo?.ogImage;
  const hideFromSearch = noIndex || seo?.noIndex === true || page?.seo?.noIndex === true;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle, description, url: path, type,
      ...(socialImage ? { images: [{ url: absoluteImageUrl(socialImage.url), alt: socialImage.alt }] } : {}),
    },
    ...(hideFromSearch ? { robots: { index: false, follow: true } } : {}),
  };
}
