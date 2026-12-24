import { getServices, getSiteSettings } from "@/lib/sanity/fetch";
import { businessJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site/site-footer";
import { SiteHeader } from "./site/site-header";
import { WhatsAppButton } from "./site/whatsapp-button";
import { MobileCtaBar } from "./site/mobile-cta-bar";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-obsidian focus:px-4 focus:py-2 focus:text-makrana">
        Skip to main content
      </a>
      <SiteHeader settings={settings} />
      <JsonLd data={businessJsonLd(settings, services)} />
      <div className="pb-16 md:pb-0">{children}<SiteFooter settings={settings} services={services} /></div>
      <WhatsAppButton settings={settings} />
      <MobileCtaBar settings={settings} />
    </>
  );
}
