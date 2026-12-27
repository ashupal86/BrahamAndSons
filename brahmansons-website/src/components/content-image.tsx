"use client";

import Image from "next/image";
import { contentImageLoader } from "@/lib/sanity/image";
import type { Picture } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

/**
 * Every content photo goes through here: right size per screen, AVIF/WebP, blur placeholder, lazy by default.
 * Previews (home, work lists) use the compressed default; an opened project passes quality={90}.
 */
export function ContentImage({
  image,
  preload = false,
  sizes = "(max-width: 768px) 100vw, 800px",
  className,
  fill = false,
  fetchPriority,
  loading,
  quality = 60,
}: {
  image: Picture;
  preload?: boolean;
  sizes?: string;
  className?: string;
  fill?: boolean;
  fetchPriority?: "high";
  loading?: "eager" | "lazy";
  quality?: 60 | 90;
}) {
  const shared = {
    loader: contentImageLoader,
    src: image.url,
    sizes,
    preload,
    // The preloaded image is the page's LCP image: fetch it before everything else.
    fetchPriority: fetchPriority ?? (preload ? ("high" as const) : undefined),
    loading,
    quality,
    placeholder: image.lqip ? ("blur" as const) : ("empty" as const),
    blurDataURL: image.lqip,
    className: cn("object-cover bg-stone/20", className),
  };
  return fill ? <Image {...shared} alt={image.alt} fill /> : <Image {...shared} alt={image.alt} width={image.width} height={image.height} />;
}
