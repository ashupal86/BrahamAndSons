import Link from "next/link";

export function SectionHeading({ id, title, link }: { id: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 border-b border-border pb-4 md:mb-12">
      <h2 id={id} className="text-3xl leading-tight md:text-[44px]">
        {title}
      </h2>
      {link && (
        <Link href={link.href} className="shrink-0 text-sm font-medium text-teak underline-offset-4 hover:underline">
          {link.label}
        </Link>
      )}
    </div>
  );
}
