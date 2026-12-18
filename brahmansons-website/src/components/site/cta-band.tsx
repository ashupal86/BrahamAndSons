import Link from "next/link";
import type { SiteSettings } from "@/lib/sanity/types";
import { DimensionLine, DraftingGrid } from "@/components/graphics/drafting";

export function CtaBand({
  title,
  settings,
  primaryLabel = "Get a free quote",
  primaryHref = "/contact#enquiry",
}: {
  title: string;
  settings: SiteSettings;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  const titleId = `cta-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const tel = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  return (
    <section aria-labelledby={titleId} className="relative isolate overflow-hidden bg-obsidian px-5 py-12 text-center text-makrana md:py-16">
      <DraftingGrid className="text-makrana opacity-40" />
      <div className="relative mx-auto max-w-3xl">
      <DimensionLine className="text-teak-light" />
      <h2 id={titleId} className="mt-5 text-3xl md:text-4xl">{title}</h2>
      <Link href={primaryHref} className="mt-6 inline-flex min-h-[52px] items-center bg-makrana px-6 text-obsidian">{primaryLabel}</Link>
      <p className="mt-4 text-sm text-stone">or call <a href={tel} className="text-makrana underline underline-offset-4">{settings.phone}</a></p>
      </div>
    </section>
  );
}
