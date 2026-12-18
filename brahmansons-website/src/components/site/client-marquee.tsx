import Image from "next/image";
import type { SiteSettings } from "@/lib/sanity/types";

type Client = NonNullable<SiteSettings["clients"]>[number];

/** Enough copies per half that one half is wider than a wide desktop viewport. */
const MIN_ITEMS_PER_HALF = 12;

function Group({ clients }: { clients: Client[] }) {
  const repeat = Math.ceil(MIN_ITEMS_PER_HALF / clients.length);
  const items = Array.from({ length: repeat }, () => clients).flat();
  return (
    <ul className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24">
      {items.map((client, i) => (
        <li key={`${client.name}-${i}`} className="flex h-14 shrink-0 items-center md:h-16">
          {client.logo ? (
            <Image
              src={client.logo.url}
              alt=""
              width={client.logo.width}
              height={client.logo.height}
              className="h-full w-auto object-contain"
            />
          ) : (
            <span className="font-display text-2xl whitespace-nowrap">{client.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Continuously moving strip of client logos, CSS-only (no client JS). Pauses on hover and
 * keyboard focus; stops entirely under prefers-reduced-motion. Logos keep their own colours.
 * Screen readers get the plain list of names once; the moving track is decorative.
 */
export function ClientMarquee({ clients }: { clients: Client[] }) {
  if (clients.length === 0) return null;
  return (
    <section aria-labelledby="clients-title" className="py-12 md:py-16">
      <h2 id="clients-title" className="container-page mb-8 text-base text-muted-foreground md:text-lg">
        Spaces we have designed and built for
      </h2>
      <p className="sr-only">{clients.map((c) => c.name).join(", ")}</p>
      <div className="marquee overflow-hidden" aria-hidden>
        <div className="marquee-track flex w-max">
          <Group clients={clients} />
          <Group clients={clients} />
        </div>
      </div>
    </section>
  );
}
