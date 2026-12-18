"use client";

import Image from "next/image";
import { contentImageLoader } from "@/lib/sanity/image";
import type { Picture } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

/** Every content photo goes through here: right size per screen, AVIF/WebP, blur placeholder. */
export function ContentImage({
  image,
  preload = false,
  sizes = "(max-width: 768px) 100vw, 800px",
  className,
  fill = false,
}: {
  image: Picture;
  preload?: boolean;
  sizes?: string;
  className?: string;
  fill?: boolean;
}) {
  const shared = {
    loader: contentImageLoader,
    src: image.url,
    sizes,
    preload,
    placeholder: image.lqip ? ("blur" as const) : ("empty" as const),
    blurDataURL: image.lqip,
    className: cn("object-cover", className),
  };
  return fill ? <Image {...shared} alt={image.alt} fill /> : <Image {...shared} alt={image.alt} width={image.width} height={image.height} />;
}
