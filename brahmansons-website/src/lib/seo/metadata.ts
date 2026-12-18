import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { absoluteImageUrl } from "@/lib/sanity/image";
import type { Picture } from "@/lib/sanity/types";

export async function routeMetadata({ title, description, path, image, type = "website" }: { title: string; description: string; path: string; image?: Picture; type?: "website" | "article" }): Promise<Metadata> {
  const settings = await getSiteSettings();
  const socialImage = image ?? settings.defaultSeo?.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type,
      ...(socialImage ? { images: [{ url: absoluteImageUrl(socialImage.url), alt: socialImage.alt }] } : {}),
    },
  };
}
