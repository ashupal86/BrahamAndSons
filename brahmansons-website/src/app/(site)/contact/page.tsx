import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHeader } from "@/components/site/page-header";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    title: "Contact",
    description: "Tell Braham & Sons about your home, office or restaurant project in Delhi NCR. We call back within one working day.",
    path: "/contact",
  });
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const settings = await getSiteSettings();
  const { address } = settings;
  const addressLine = [address.street, address.locality, address.city, address.region, address.postalCode].filter(Boolean).join(", ");
  const whatsapp = settings.whatsapp.replace(/\D/g, "");
  return (
    <main id="main">
      <PageHeader title="Tell us about your space" intro="Share a few details and we will call you within one working day." />
      <div id="enquiry" className="container-page grid gap-14 md:grid-cols-12">
        <section aria-labelledby="enquiry-title" className="md:col-span-7">
          <h2 id="enquiry-title" className="sr-only">Send an enquiry</h2>
          <Suspense fallback={<div className="h-[520px]" aria-hidden />}>
            <EnquiryForm projectType={searchParams.then((p) => p.type)} />
          </Suspense>
        </section>
        <section aria-labelledby="contact-details" className="md:col-span-4 md:col-start-9">
          <h2 id="contact-details" className="text-2xl">Studio</h2>
          <address className="mt-4 space-y-3 border-t border-foreground pt-4 not-italic">
            <p>{addressLine}</p>
            <p><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="text-teak underline-offset-4 hover:underline">{settings.phone}</a></p>
            <p><a href={`mailto:${settings.email}`} className="text-teak underline-offset-4 hover:underline">{settings.email}</a></p>
            <p><a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`} target="_blank" rel="noreferrer" className="text-teak underline-offset-4 hover:underline">Chat on WhatsApp</a></p>
            <p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.name}, ${addressLine}`)}`} target="_blank" rel="noreferrer" className="text-teak underline-offset-4 hover:underline">
                Open in Google Maps
              </a>
            </p>
          </address>
        </section>
      </div>
    </main>
  );
}
