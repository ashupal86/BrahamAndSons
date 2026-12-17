import type { Metadata } from "next";
import { PortableContent } from "@/components/portable-content";
import { getServices } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateMetadata(): Promise<Metadata> { return routeMetadata({ title: "Services", description: "Architecture, interiors and project delivery services from Braham & Sons.", path: "/services" }); }
export default async function ServicesPage() {
  const services = await getServices();
  return <main id="main"><h1>Services</h1>{services.length ? <ul>{services.map(service => <li key={service._id}><article><h2>{service.title}</h2><p>{service.summary}</p><PortableContent value={service.body} /></article></li>)}</ul> : <p>Service details will be added soon.</p>}</main>;
}
