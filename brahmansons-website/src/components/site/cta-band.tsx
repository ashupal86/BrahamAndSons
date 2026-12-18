import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/sanity/types";
import { DimensionLine, DraftingGrid } from "@/components/graphics/drafting";

type SecondaryAction = "call" | "site-visit" | "site-visit-and-call";

export function CtaBand({
  title,
  settings,
  secondary = "call",
  primaryLabel = "Get a free quote",
  primaryHref = "/contact#enquiry",
}: {
  title: string;
  settings: SiteSettings;
  secondary?: SecondaryAction;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  const titleId = `cta-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const tel = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const whatsapp = `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`;
  return (
    <section aria-labelledby={titleId} className="relative isolate overflow-hidden bg-obsidian px-5 py-12 text-center text-makrana md:py-16">
      <DraftingGrid className="text-makrana opacity-40" />
      <div className="relative mx-auto max-w-3xl">
      <DimensionLine className="text-teak-light" />
      <h2 id={titleId} className="mt-5 text-3xl md:text-4xl">{title}</h2>
      <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-3">
        <Link href={primaryHref} className="inline-flex min-h-[52px] items-center bg-makrana px-6 text-obsidian">{primaryLabel}</Link>
        {secondary !== "call" && <Link href="/contact?type=site-visit#enquiry" className="inline-flex min-h-[52px] items-center border border-makrana px-6">Book a site visit</Link>}
        {secondary !== "site-visit" && <a href={tel} className="inline-flex min-h-[52px] items-center border border-makrana px-6">Call {settings.phone}</a>}
      </div>
      <a href={whatsapp} className="mt-4 inline-flex items-center gap-2 text-teak-light underline"><MessageCircle aria-hidden size={16} />Chat on WhatsApp</a>
      </div>
    </section>
  );
}
