"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactHref } from "@/lib/contact-links";

export function HeaderContactLink({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  return <Link href={contactHref({ from: pathname || "/" })} className={mobile ? "btn-primary h-10 min-h-0 whitespace-nowrap px-3 text-sm md:hidden" : "btn-primary hidden h-11 min-h-0 px-4 text-sm md:inline-flex"}>{mobile ? "Get quote" : "Get a free quote"}</Link>;
}
