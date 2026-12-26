import Link from "next/link";
import { LogoSkyline } from "@/components/graphics/logo-skyline";
import { MobileMenu } from "./mobile-menu";
import { HeaderScroll } from "./header-scroll";
import { navLinks } from "./nav-links";
import { WordmarkLogo } from "./brand-logos";
import { HeaderContactLink } from "./header-contact-link";
import type { SiteSettings } from "@/lib/sanity/types";

export function SiteHeader({ settings: { name, phone, ctaLabel, ctaLabelShort } }: { settings: SiteSettings }) {
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  return <header className="tone-light sticky top-0 z-40"><HeaderScroll><div className="container-page flex h-[72px] items-center justify-between gap-3 md:gap-5"><Link href="/" aria-label={`${name} — home`} className="flex shrink-0 items-center gap-2"><LogoSkyline className="site-logo-mark h-6 md:h-7"/><WordmarkLogo className="h-3 w-[88px] min-[360px]:h-3.5 min-[360px]:w-[104px] min-[400px]:h-4 md:h-7 md:w-40"/></Link><nav aria-label="Main navigation" className="hidden lg:block"><ul className="flex items-center gap-7 text-[15px]">{navLinks.map((link) => <li key={link.href}><Link data-nav-link href={link.href} className="header-nav-link underline-offset-8 decoration-teak decoration-2 hover:underline">{link.label}</Link></li>)}</ul></nav><div className="flex items-center gap-2 md:gap-4"><a href={tel} className="hidden text-sm xl:block">{phone}</a><HeaderContactLink label={ctaLabel}/><HeaderContactLink label={ctaLabelShort} mobile/><div className="lg:hidden"><MobileMenu name={name} phone={phone}/></div></div></div></HeaderScroll></header>;
}
