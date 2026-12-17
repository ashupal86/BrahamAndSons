import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { urlFor } from "@/lib/sanity/image";
import Image from "next/image";
import { sanityLoader } from "@/lib/sanity/image";

export function PortableContent({ value }: { value?: unknown[] }) {
  if (!value?.length) return null;
  return <PortableText value={value as PortableTextBlock[]} components={{ types: { image: ({ value: image }: { value: { asset?: { _ref: string; metadata?: { lqip?: string; dimensions?: { width: number; height: number } } }; alt?: string; caption?: string } }) => image.asset ? <figure><Image loader={sanityLoader} src={urlFor(image.asset).width(1200).url()} width={image.asset.metadata?.dimensions?.width ?? 1200} height={image.asset.metadata?.dimensions?.height ?? 800} sizes="(max-width: 768px) 100vw, 800px" alt={image.alt || "Article image"} placeholder={image.asset.metadata?.lqip ? "blur" : "empty"} blurDataURL={image.asset.metadata?.lqip} />{image.caption && <figcaption>{image.caption}</figcaption>}</figure> : null } }} />;
}
