import Link from "next/link";

export function MobileCtaBar({ phone }: { phone: string }) {
  return <div className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-2 gap-2 bg-obsidian p-2 md:hidden"><a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center justify-center border border-makrana text-makrana">Call</a><Link href="/contact#enquiry" className="flex items-center justify-center bg-makrana text-obsidian">Get a free quote</Link></div>;
}
