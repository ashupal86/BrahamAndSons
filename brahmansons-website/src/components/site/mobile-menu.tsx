"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "./nav-links";

export function MobileMenu({ name, phone }: { name: string; phone: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex size-11 items-center justify-center lg:hidden" aria-label="Open menu">
        <Menu className="size-6" aria-hidden />
      </SheetTrigger>
      <SheetContent side="right" className="w-full bg-makrana p-6 sm:max-w-sm">
        <SheetTitle className="font-display text-xl font-normal">{name}</SheetTitle>
        <nav aria-label="Mobile navigation" className="mt-8">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-auto text-muted-foreground">
          Call {phone}
        </a>
      </SheetContent>
    </Sheet>
  );
}
