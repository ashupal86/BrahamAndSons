"use client";

import { useState } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import useMediaQuery from "@mui/material/useMediaQuery";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Picture } from "@/lib/sanity/types";

/**
 * Masonry gallery (MUI ImageList) with a keyboard-friendly lightbox (shadcn Dialog).
 * Loaded only on project pages that have gallery photos.
 */
export function ProjectGallery({ images, title }: { images: Picture[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const wide = useMediaQuery("(min-width: 768px)", { noSsr: true });
  const open = index !== null;
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));

  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ImageList variant="standard" cols={wide ? 2 : 1} gap={wide ? 24 : 16} sx={{ m: 0, overflow: "visible" }}>
        {images.map((image, i) => (
          <ImageListItem key={`${image.url}-${i}`} cols={i === 0 && wide ? 2 : 1}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="block w-full cursor-zoom-in"
              aria-label={`Open photo ${i + 1} of ${images.length}: ${image.alt}`}
            >
              <ContentImage image={image} sizes="(max-width: 768px) 100vw, 650px" className="h-auto w-full" quality={90} />
            </button>
            {image.caption && <p className="mt-2 text-[15px] text-shadow">{image.caption}</p>}
          </ImageListItem>
        ))}
      </ImageList>

      <Dialog open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent
          className="max-w-[min(96vw,1400px)] gap-3 border-0 bg-obsidian p-3 text-makrana sm:max-w-[min(96vw,1400px)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogTitle className="sr-only">{title} photographs</DialogTitle>
          {open && (
            <>
              <div className="relative h-[78svh] w-full">
                <ContentImage image={images[index]} fill sizes="96vw" className="object-contain" quality={90} />
              </div>
              <div className="flex items-center justify-between gap-4 px-1 text-sm">
                <p>{images[index].caption ?? images[index].alt}</p>
                {images.length > 1 && (
                  <div className="flex shrink-0 items-center gap-1">
                    <button type="button" onClick={() => step(-1)} className="inline-flex size-11 items-center justify-center" aria-label="Previous photo">
                      <ChevronLeft className="size-5" aria-hidden />
                    </button>
                    <span className="tabular">{index + 1} / {images.length}</span>
                    <button type="button" onClick={() => step(1)} className="inline-flex size-11 items-center justify-center" aria-label="Next photo">
                      <ChevronRight className="size-5" aria-hidden />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AppRouterCacheProvider>
  );
}
