import type { Post, Project, Service, SiteSettings } from "@/lib/sanity/types";
import { absoluteImageUrl } from "@/lib/sanity/image";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
export const businessId = `${baseUrl}/#business`;
export function businessJsonLd(settings: SiteSettings | null, services: Service[] = []) {
  if (!settings) return null;
  const address = settings.address;
  const phones = [settings.phone, settings.phoneAlt].filter(Boolean);
  return {
    "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": businessId, name: settings.name, url: baseUrl,
    logo: `${baseUrl}/brand/logo-full-dark.png`, image: `${baseUrl}/brand/logo-full-dark.png`,
    ...(settings.intro || settings.tagline ? { description: settings.intro || settings.tagline } : {}),
    ...(settings.foundedYear ? { foundingDate: String(settings.foundedYear) } : {}),
    telephone: settings.phone, email: settings.email,
    contactPoint: phones.map((telephone) => ({ "@type": "ContactPoint", telephone, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] })),
    address: { "@type": "PostalAddress", streetAddress: [address.street, address.locality].filter(Boolean).join(", "), addressLocality: address.city, addressRegion: address.region, postalCode: address.postalCode, addressCountry: address.country },
    ...(settings.geo ? { geo: { "@type": "GeoCoordinates", latitude: settings.geo.lat, longitude: settings.geo.lng } } : {}),
    areaServed: settings.areasServed ?? [],
    knowsAbout: ["Commercial interior design", "Office interior design", "Coworking space design", "Restaurant and cafe interior design", "Residential interior design", "Turnkey design and build"],
    ...(services.length ? { hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, description: service.summary, url: `${baseUrl}/services#${service.slug}` } })) } } : {}),
    sameAs: settings.socials?.map(s => s.url) ?? [],
  };
}
export function projectJsonLd(project: Project) {
  const url = `${baseUrl}/work/project/${project.slug}`;
  return { "@context": "https://schema.org", "@graph": [{ "@type": "CreativeWork", name: project.title, creator: { "@id": businessId }, ...(project.concept ? { genre: "3D design concept" } : {}), description: project.summary, url, ...(project.year ? { dateCreated: String(project.year) } : {}), ...(project.city && !project.concept ? { locationCreated: { "@type": "Place", name: project.city } } : {}), ...(project.cover ? { image: absoluteImageUrl(project.cover.url) } : {}) }, breadcrumbJsonLd([{ name: "Home", url: baseUrl }, { name: "Work", url: `${baseUrl}/work` }, { name: project.title, url }]) ] };
}
export function postJsonLd(post: Post) {
  const url = `${baseUrl}/journal/${post.slug}`;
  return { "@context": "https://schema.org", "@graph": [{ "@type": "Article", headline: post.title, description: post.excerpt, datePublished: post.publishedAt, url, ...(post.cover ? { image: absoluteImageUrl(post.cover.url) } : {}) }, breadcrumbJsonLd([{ name: "Home", url: baseUrl }, { name: "Journal", url: `${baseUrl}/journal` }, { name: post.title, url }]) ] };
}
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) };
}
export function serializeJsonLd(data: unknown) { return JSON.stringify(data).replace(/</g, "\\u003c"); }
