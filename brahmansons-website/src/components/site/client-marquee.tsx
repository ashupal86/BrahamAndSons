import Image from "next/image";
import { contentImageLoader } from "@/lib/sanity/image";
import type { SiteSettings } from "@/lib/sanity/types";
import { Section } from "./section";

type Client = NonNullable<SiteSettings["clients"]>[number];

function Group({ clients, duplicate = false }: { clients: Client[]; duplicate?: boolean }) {
  return <ul aria-hidden={duplicate || undefined} className="flex shrink-0 items-center gap-16 pr-16">{clients.map((client) => <li key={client.name} className={`flex h-12 shrink-0 items-center justify-center ${client.logo ? "w-32" : "min-w-32 whitespace-nowrap"}`}>{client.logo ? <Image unoptimized src={contentImageLoader({ src: client.logo.url, width: 400, quality: 90 })} alt={duplicate ? "" : client.name} width={client.logo.width} height={client.logo.height} className="h-full w-full object-contain"/> : <span className="font-display text-xl">{client.name}</span>}</li>)}</ul>;
}

export function ClientMarquee({ title, clients, tone = "light" }: { title: string; clients: Client[]; tone?: "light" | "dark" }) {
  if (!clients.length) return null;
  return <Section tone={tone} ariaLabel="Our clients" contentClassName="flex flex-col md:flex-row md:items-center"><p className="mb-4 text-[15px] text-shadow md:mb-0 md:w-1/3">{title}</p><div className="marquee overflow-hidden md:w-2/3"><div className="marquee-track flex w-max"><Group clients={clients}/><Group clients={clients} duplicate/></div></div></Section>;
}
