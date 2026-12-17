import Image from "next/image";
import { sanityLoader, urlFor } from "@/lib/sanity/image";
import type { SanityImage } from "@/lib/sanity/types";

export function ContentImage({ image, preload = false, sizes = "(max-width: 768px) 100vw, 800px" }: { image: SanityImage; preload?: boolean; sizes?: string }) {
  return <Image loader={sanityLoader} src={urlFor(image.asset).width(1200).url()} alt={image.alt} width={image.asset.metadata?.dimensions?.width ?? 1200} height={image.asset.metadata?.dimensions?.height ?? 800} sizes={sizes} placeholder={image.asset.metadata?.lqip ? "blur" : "empty"} blurDataURL={image.asset.metadata?.lqip} preload={preload} />;
}
