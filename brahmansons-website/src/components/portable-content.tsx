import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { ContentImage } from "@/components/content-image";
import type { Picture } from "@/lib/sanity/types";

export function PortableContent({ value }: { value?: unknown[] }) {
  if (!value?.length) return null;
  return (
    <PortableText
      value={value as PortableTextBlock[]}
      components={{
        types: {
          image: ({ value: image }: { value: Picture }) =>
            image.url ? (
              <figure className="my-10">
                <ContentImage image={image} sizes="(max-width: 768px) 100vw, 768px" />
                {image.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>}
              </figure>
            ) : null,
        },
      }}
    />
  );
}
