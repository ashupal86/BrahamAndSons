import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
import { fallbackContact } from "@/lib/fallback-contact";
export async function generateMetadata(): Promise<Metadata> { return routeMetadata({ title: "Contact", description: "Tell Braham & Sons about your architecture or interior project.", path: "/contact" }); }
export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phone = settings?.phone || fallbackContact.phone;
  const whatsapp = (settings?.whatsapp || fallbackContact.whatsapp).replace(/\D/g, "");
  const address = settings?.address;
  const mapQuery = address ? encodeURIComponent([address.street, address.locality, address.city, address.region, address.postalCode].filter(Boolean).join(", ")) : "Greater+Noida+India";
  return <main id="main"><h1>Contact us</h1><section aria-labelledby="contact-details"><h2 id="contact-details">Get in touch</h2><address>{address ? <>{address.street}, {address.locality}, {address.city}, {address.region} {address.postalCode}, {address.country}</> : "Greater Noida, Uttar Pradesh, India"}</address><p><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></p>{settings?.email && <p><a href={`mailto:${settings.email}`}>{settings.email}</a></p>}<p><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p><p><a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">View our location on Google Maps</a></p></section><section aria-labelledby="enquiry-title"><h2 id="enquiry-title">Send an enquiry</h2><Suspense fallback={<p>Loading enquiry form…</p>}><EnquiryForm /></Suspense></section></main>;
}
