import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { navLinks } from "./nav-links";

export function SiteHeader({ phone }: { phone: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-makrana/90 backdrop-blur supports-[backdrop-filter]:bg-makrana/75">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl tracking-tight">
          Braham &amp; Sons
        </Link>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="py-2 underline-offset-[6px] decoration-teak decoration-2 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu phone={phone} />
      </div>
    </header>
  );
}
