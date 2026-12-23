import Link from "next/link";
import type { SiteSettings } from "@/lib/sanity/types";
import { DimensionLine, DraftingGrid } from "@/components/graphics/drafting";
import { contactHref } from "@/lib/contact-links";

export function CtaBand({
  title,
  settings,
  primaryLabel = "Get a free quote",
  primaryHref = "/contact#enquiry",
  context,
}: {
  title: string;
  settings: SiteSettings;
  primaryLabel?: string;
  primaryHref?: string;
  context?: { type?: string; project?: string; from?: string };
}) {
  const titleId = `cta-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const tel = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  return (
    <section aria-labelledby={titleId} className="tone-dark relative isolate overflow-hidden px-5 py-12 text-center md:py-16">
      <DraftingGrid className="text-makrana opacity-40" />
      <div className="relative mx-auto max-w-3xl">
      <DimensionLine className="text-teak-light" />
      <h2 id={titleId} className="mt-5 text-3xl md:text-4xl">{title}</h2>
      <Link href={context ? contactHref(context) : primaryHref} className="btn-primary mt-6 min-h-[52px]">{primaryLabel}</Link>
      <p className="mt-4 text-sm text-stone">or call <a href={tel} className="text-makrana underline underline-offset-4">{settings.phone}</a></p>
      </div>
    </section>
  );
}
