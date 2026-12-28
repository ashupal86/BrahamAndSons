import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import type { Service, SiteSettings } from "@/lib/sanity/types";
import { navLinks } from "./nav-links";
import { NorthArrow } from "@/components/graphics/drafting";
import { WordmarkLogo } from "./brand-logos";
import { LogoSkyline } from "@/components/graphics/logo-skyline";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter({ settings, services }: { settings: SiteSettings; services: Service[] }) {
  const { address } = settings;
  return (
    <footer className="tone-dark border-t border-[color-mix(in_srgb,var(--color-makrana)_10%,transparent)]">
      <div className="container-page grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <Link href="/" aria-label={settings.name} className="flex items-center gap-2"><LogoSkyline className="!w-20 md:!w-24" /><WordmarkLogo className="h-5 w-40 md:h-6 md:w-48" /></Link>
          <div className="mt-6 max-w-md [&_label]:text-stone">
            <NewsletterForm tone="dark" />
          </div>
        </div>
        <div className="md:col-span-2 md:col-start-6">
          <h2 className="font-sans text-sm font-medium text-stone">Studio</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-teak-light hover:underline">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-sm font-medium text-stone">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service._id}>
                <Link href={`/services#${service.slug}`} className="text-teak-light hover:underline">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-medium text-stone">Contact</h2>
          <address className="mt-4 space-y-2 not-italic">
            <NorthArrow className="mb-3 text-teak-light"/>
            <p>{[address.street, address.locality, address.city].filter(Boolean).join(", ")}</p>
            <p><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:underline">{settings.phone}</a></p>
            {settings.phoneAlt && <p><a href={`tel:${settings.phoneAlt.replace(/\s/g, "")}`} className="hover:underline">{settings.phoneAlt}</a></p>}
            <p><a href={`mailto:${settings.email}`} className="break-words hover:underline">{settings.email}</a></p>
            {settings.socials?.map((social) => <p key={social.url}><a href={social.url} target="_blank" rel="noreferrer" className="hover:underline">{social.platform}</a></p>)}
          </address>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-makrana/15 py-6 text-sm text-stone md:flex-row md:justify-between">
        <p>© {await currentYear()} {settings.name}, {address.city}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-makrana">Privacy</Link>
          <p>Website maintained by <a href="https://devinit.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-makrana">devinit.in</a></p>
        </div>
      </div>
    </footer>
  );
}
