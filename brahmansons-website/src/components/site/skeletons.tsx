import { cn } from "@/lib/utils";

/** Grey placeholder block with a soft pulse; static when the visitor prefers reduced motion. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rounded-sm bg-stone/25 motion-safe:animate-pulse", className)} />;
}

function PageHeaderSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-5 h-12 w-3/4 md:h-16 md:w-1/2" />
      <Skeleton className="mt-4 h-5 w-2/3 md:w-1/3" />
    </div>
  );
}

/** Work and work-type pages: header + project card grid. */
export function ProjectGridSkeleton() {
  return (
    <div role="status" aria-label="Loading projects">
      <PageHeaderSkeleton />
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-[4/5] w-full" />
            <Skeleton className="mt-3 h-5 w-2/3" />
            <Skeleton className="mt-2 h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Single project page: header, wide cover, details + gallery. */
export function ProjectPageSkeleton() {
  return (
    <div role="status" aria-label="Loading project">
      <PageHeaderSkeleton />
      <Skeleton className="mt-10 aspect-[16/9] w-full rounded-none md:aspect-[21/9]" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-10 px-6 pb-24 md:grid-cols-2">
        <div className="space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>
        <div className="space-y-3">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-4 w-full" />)}</div>
      </div>
    </div>
  );
}

/** Text pages (journal list). */
export function ListPageSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <PageHeaderSkeleton />
      <div className="mx-auto mt-12 max-w-6xl space-y-6 px-6 pb-24">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="grid gap-4 md:grid-cols-[240px_1fr]">
            <Skeleton className="aspect-[3/2] w-full" />
            <div className="space-y-2"><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Fallback for every other page (home, contact, services, studio, journal posts): header, wide image, text. */
export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page">
      <PageHeaderSkeleton />
      <Skeleton className="mt-10 aspect-[16/9] w-full rounded-none md:aspect-[21/9]" />
      <div className="mx-auto mt-12 max-w-3xl space-y-3 px-6 pb-24">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className={i % 3 === 2 ? "h-4 w-2/3" : "h-4 w-full"} />)}
      </div>
    </div>
  );
}
