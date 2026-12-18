import { getServices, getSiteSettings } from "@/lib/sanity/fetch";
import { businessJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site/site-footer";
import { SiteHeader } from "./site/site-header";
import { WhatsAppButton } from "./site/whatsapp-button";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-charcoal focus:px-4 focus:py-2 focus:text-makrana">
        Skip to main content
      </a>
      <SiteHeader phone={settings.phone} />
      <JsonLd data={businessJsonLd(settings)} />
      {children}
      <SiteFooter settings={settings} services={services} />
      <WhatsAppButton number={settings.whatsapp} />
    </>
  );
}
