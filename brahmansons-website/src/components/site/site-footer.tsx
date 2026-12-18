import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import type { Service, SiteSettings } from "@/lib/sanity/types";
import { navLinks } from "./nav-links";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter({ settings, services }: { settings: SiteSettings; services: Service[] }) {
  const { address } = settings;
  return (
    <footer className="mt-24 bg-charcoal text-makrana md:mt-40">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <p className="font-display text-3xl leading-tight md:text-4xl">Design notes and new projects, about once a month.</p>
          <div className="mt-6 max-w-md [&_label]:text-makrana/80">
            <NewsletterForm tone="dark" />
          </div>
        </div>
        <div className="md:col-span-2 md:col-start-7">
          <h2 className="font-sans text-sm font-medium text-makrana/60">Studio</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-medium text-makrana/60">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service._id}>
                <Link href={`/services#${service.slug}`} className="hover:underline">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-medium text-makrana/60">Contact</h2>
          <address className="mt-4 space-y-2 not-italic">
            <p>{[address.street, address.locality, address.city].filter(Boolean).join(", ")}</p>
            <p><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:underline">{settings.phone}</a></p>
            <p><a href={`mailto:${settings.email}`} className="break-all hover:underline">{settings.email}</a></p>
          </address>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-makrana/15 py-6 text-sm text-makrana/60 md:flex-row md:justify-between">
        <p>© {await currentYear()} {settings.name}, {address.city}</p>
        <Link href="/privacy" className="hover:text-makrana">Privacy</Link>
      </div>
    </footer>
  );
}
