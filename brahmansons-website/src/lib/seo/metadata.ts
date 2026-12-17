import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImage } from "@/lib/sanity/types";

export async function routeMetadata({ title, description, path, image, type = "website" }: { title: string; description: string; path: string; image?: SanityImage; type?: "website" | "article" }): Promise<Metadata> {
  const settings = await getSiteSettings();
  const socialImage = image ?? settings?.defaultSeo?.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type,
      ...(socialImage ? { images: [{ url: urlFor(socialImage.asset).width(1200).url(), alt: socialImage.alt }] } : {}),
    },
  };
}
