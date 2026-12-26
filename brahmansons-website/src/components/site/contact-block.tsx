import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DraftingGrid, NorthArrow } from "@/components/graphics/drafting";
import { EnquiryForm } from "@/components/enquiry-form";
import { contactLinks } from "@/lib/contact-links";
import type { SiteSettings } from "@/lib/sanity/types";

const nextSteps = ["We call you back within one working day.", "We visit the site and take measurements.", "You get drawings, a fixed scope and a quote."];
const countryName = (code: string) => new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;

type FormProps = { projectType?: string; projectSlug?: string; projectTitle?: string; sourcePath: string };

/**
 * The one contact layout, used by the home page section and the Contact page:
 * a dark panel with the quickest ways to reach the studio and what happens next, beside the step-by-step form.
 * `headingLevel` is 1 on the Contact page and 2 on the home page.
 */
export function ContactBlock({ settings, heading, intro, headingLevel = 2, form }: { settings: SiteSettings; heading: string; intro?: string; headingLevel?: 1 | 2; form: FormProps }) {
  const links = contactLinks(settings);
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const Sub = headingLevel === 1 ? "h2" : "h3";
  const altPhone = settings.phoneAlt ? `tel:${settings.phoneAlt.replace(/[^+\d]/g, "")}` : undefined;
  const place = [settings.address.locality, settings.address.city].filter(Boolean).join(", ");
  const quick = "group flex min-h-14 items-center gap-3 border border-makrana/25 px-4 py-3 transition-colors hover:border-teak-light hover:bg-makrana/5 focus-visible:border-teak-light";
  return (
    // Phones: heading + quick actions, then the form, then next steps and details.
    // Desktop: one dark column (both dark parts) beside the form.
    <div className="contact-block relative grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-[auto_1fr]">
      <div aria-hidden className="tone-dark absolute inset-y-0 left-0 hidden w-[calc(5/12*100%)] overflow-hidden bg-obsidian md:block"><DraftingGrid className="text-makrana opacity-40" /><NorthArrow className="absolute right-10 top-10 text-makrana/40" /></div>
      <div className="tone-dark relative flex flex-col gap-10 bg-obsidian px-6 pt-12 pb-10 text-makrana sm:px-10 md:col-start-1 md:row-start-1 md:bg-transparent md:px-12 md:pt-16 lg:px-16">
        <div>
          <Heading id="contact-title" className="max-w-[14ch] text-4xl leading-[1.05] md:text-5xl">{heading}</Heading>
          {intro && <p className="mt-5 max-w-[42ch] text-makrana/75">{intro}</p>}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
          <li><a href={links.phone} className={quick}><Phone aria-hidden size={20} className="shrink-0 text-teak-light" /><span><span className="block text-xs text-makrana/60">Call now</span>{settings.phone}</span></a></li>
          <li><a href={links.whatsapp} target="_blank" rel="noreferrer" className={quick}><MessageCircle aria-hidden size={20} className="shrink-0 text-teak-light" /><span><span className="block text-xs text-makrana/60">WhatsApp</span>Send photos of your site</span></a></li>
        </ul>
      </div>
      <div className="tone-dark relative flex flex-col gap-10 bg-obsidian px-6 pb-12 text-makrana sm:px-10 md:col-start-1 md:row-start-2 md:bg-transparent md:px-12 md:pb-16 lg:px-16">
        <div className="border-t border-makrana/20 pt-8">
          <Sub className="text-xl">What happens next</Sub>
          <ol className="mt-5 space-y-4">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex gap-4 text-sm text-makrana/85">
                <span aria-hidden className="flex size-7 shrink-0 items-center justify-center border border-teak-light/60 font-display text-teak-light">{index + 1}</span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <ul className="mt-auto grid gap-4 border-t border-makrana/20 pt-8 text-sm sm:grid-cols-2">
          {altPhone && <li><a href={altPhone} className="flex items-start gap-3 underline-offset-4 hover:underline"><Phone aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Also call</span>{settings.phoneAlt}</span></a></li>}
          <li><a href={links.email} className="flex items-start gap-3 underline-offset-4 hover:underline"><Mail aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span className="min-w-0"><span className="block text-makrana/60">Email</span><span className="break-words">{settings.email}</span></span></a></li>
          <li><a href={links.directions} target="_blank" rel="noreferrer" className="flex items-start gap-3 underline-offset-4 hover:underline"><MapPin aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Studio</span>{place}, {countryName(settings.address.country)}</span></a></li>
          <li className="flex items-start gap-3"><Clock aria-hidden size={16} className="mt-0.5 shrink-0 text-teak-light" /><span><span className="block text-makrana/60">Site visits</span>Across {settings.serviceRegion}</span></li>
        </ul>
      </div>
      <div id="enquiry" className="tone-light scroll-mt-24 px-6 py-12 max-md:row-start-2 sm:px-10 md:col-start-2 md:row-span-2 md:row-start-1 md:px-12 md:py-16 lg:px-20">
        <div className="mx-auto max-w-xl border border-obsidian/15 bg-makrana p-6 shadow-[0_1px_0_rgba(0,0,0,.04)] sm:p-8">
          <Sub className="text-3xl">Start an enquiry</Sub>
          <p className="mt-2 text-shadow">Four short questions. It takes under a minute.</p>
          <div className="mt-8"><Suspense fallback={<div className="h-[420px]" aria-hidden />}><EnquiryForm {...form} showTalkLine={false} /></Suspense></div>
          <p className="mt-6 border-t border-obsidian/10 pt-4 text-xs text-shadow">Your details are used only to respond to this enquiry. See our <a href="/privacy" className="text-teak underline underline-offset-4">privacy policy</a>.</p>
        </div>
      </div>
    </div>
  );
}
