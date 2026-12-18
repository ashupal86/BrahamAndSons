import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { HeaderScroll } from "./header-scroll";
import { navLinks } from "./nav-links";

export function SiteHeader({ phone }: { phone: string }) {
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  return <header className="sticky top-0 z-40 border-b border-obsidian/15 bg-makrana"><HeaderScroll><div className="container-page flex h-[72px] items-center justify-between gap-3 md:gap-5"><Link href="/" aria-label="Braham & Sons home" className="flex shrink-0 items-center gap-2"><Image src="/brand/logo-mark-dark.png" alt="Braham & Sons" width={1016} height={456} sizes="64px" className="h-6 w-auto md:h-7"/><Image src="/brand/logo-wordmark-dark.png" alt="" aria-hidden width={1444} height={168} sizes="160px" className="h-3.5 w-auto min-[400px]:h-4 md:h-7"/></Link><nav aria-label="Main navigation" className="hidden lg:block"><ul className="flex items-center gap-7 text-[15px]">{navLinks.map((link) => <li key={link.href}><Link data-nav-link href={link.href} className="header-nav-link underline-offset-8 decoration-teak decoration-2 hover:underline">{link.label}</Link></li>)}</ul></nav><div className="flex items-center gap-2 md:gap-4"><a href={tel} className="hidden text-sm xl:block">{phone}</a><Link href="/contact#enquiry" className="hidden h-11 items-center bg-obsidian px-4 text-sm text-makrana md:inline-flex">Get a free quote</Link><Link href="/contact#enquiry" className="inline-flex h-10 items-center whitespace-nowrap bg-obsidian px-3 text-sm text-makrana md:hidden">Get quote</Link><div className="md:hidden"><MobileMenu phone={phone}/></div></div></div></HeaderScroll></header>;
}
